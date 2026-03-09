from flask import Flask, render_template, request, redirect, url_for, session, flash
import sqlite3
import os
from datetime import date
from flask import send_file
import io
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

app = Flask(__name__)
app.secret_key = "zaventem_2.0"

DB = "projecten.db"
STUDENTS_MAP = "students"  # map waar alle bestanden komen

# ── helpers ────────────────────────────────────────────────────────────────────

def get_db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    c = conn.cursor()

    c.execute("""CREATE TABLE IF NOT EXISTS gebruikers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        gebruikersnaam TEXT UNIQUE,
        wachtwoord TEXT,
        rol TEXT DEFAULT 'student'
    )""")

    c.execute("""CREATE TABLE IF NOT EXISTS projecten (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        gebruiker_id INTEGER,
        titel TEXT,
        teamleden TEXT,
        doel TEXT,
        planning TEXT,
        materialen TEXT,
        FOREIGN KEY (gebruiker_id) REFERENCES gebruikers(id)
    )""")

    c.execute("""CREATE TABLE IF NOT EXISTS logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        gebruiker_id INTEGER,
        weeknummer INTEGER,
        datum TEXT,
        wat_gedaan TEXT,
        reflectie TEXT,
        ai_samenvatting TEXT,
        FOREIGN KEY (gebruiker_id) REFERENCES gebruikers(id)
    )""")

    # vooraf gemaakte accounts — voeg hier nieuwe studenten toe
    accounts = [
        ("leerkracht", "leerkracht123", "leerkracht"),
        ("maxim","maxim1234","student"),
        ("jitse","jitse1234","student"),
        ("sverre","sverre123","student"),
        ("daan","daan123","student"),
        ("toby","toby123","student"),
        ("mayco","mayco123","student"),
        ("mathias","mathias123","student"),
        ("aiham","aihm123","student"),
        ("kachiek","kachiek123","student"),
        ("angelo","angelo123","student"),
        ("kobe","kobe123","student"),
        ("jasper","jasper123","student"),
        ("thomas","thomas123","student"),
        ("levi","levi123","student"),
        ("finn","finn123","student"),
        ("mohamed","mohamed123","student"),
    ]
    for naam, ww, rol in accounts:
        try:
            c.execute("INSERT INTO gebruikers (gebruikersnaam, wachtwoord, rol) VALUES (?, ?, ?)",
                      (naam, ww, rol))
        except sqlite3.IntegrityError:
            pass

    conn.commit()
    conn.close()

def huidige_gebruiker():
    return session.get("gebruiker")

def login_vereist(f):
    from functools import wraps
    @wraps(f)
    def wrapper(*args, **kwargs):
        if not huidige_gebruiker():
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return wrapper

def vraag_ollama(project, wat_gedaan):
    """Stuur de input naar Ollama en geef de samenvatting terug. Geeft None terug als Ollama niet draait."""
    try:
        import ollama
        prompt = (
            f"Een student werkt aan een project genaamd '{project['titel']}'. "
            f"Het doel is: {project['doel']}. "
            f"Deze week heeft de student het volgende gedaan: {wat_gedaan}. "
            f"Schrijf een korte gestructureerde samenvatting van 2-3 zinnen in het Nederlands van wat de student deze week heeft bereikt."
        )
        response = ollama.chat(model="llama3", messages=[{"role": "user", "content": prompt}])
        return response["message"]["content"]
    except Exception:
        return None  # Ollama draait niet, gewoon overslaan

# ── login / logout ─────────────────────────────────────────────────────────────

@app.route("/", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        naam = request.form["gebruikersnaam"]
        ww   = request.form["wachtwoord"]
        conn = get_db()
        user = conn.execute(
            "SELECT * FROM gebruikers WHERE gebruikersnaam=? AND wachtwoord=?", (naam, ww)
        ).fetchone()
        conn.close()
        if user:
            session["gebruiker"] = {
                "id": user["id"],
                "naam": user["gebruikersnaam"],
                "rol": user["rol"]
            }
            if user["rol"] == "leerkracht":
                return redirect(url_for("leerkracht_dashboard"))
            return redirect(url_for("student_dashboard"))
        flash("Verkeerde gebruikersnaam of wachtwoord.")
    return render_template("login.html")

@app.route("/uitloggen")
def uitloggen():
    session.clear()
    return redirect(url_for("login"))

# ── student ────────────────────────────────────────────────────────────────────

@app.route("/student")
@login_vereist
def student_dashboard():
    user = huidige_gebruiker()
    conn = get_db()
    project = conn.execute("SELECT * FROM projecten WHERE gebruiker_id=?", (user["id"],)).fetchone()
    logs = []
    if project:
        logs = conn.execute(
            "SELECT * FROM logs WHERE gebruiker_id=? ORDER BY weeknummer DESC", (user["id"],)
        ).fetchall()
    conn.close()
    return render_template("student_dashboard.html", project=project, logs=logs, user=user)

@app.route("/project/instellen", methods=["GET", "POST"])
@login_vereist
def project_instellen():
    user = huidige_gebruiker()
    conn = get_db()
    project = conn.execute("SELECT * FROM projecten WHERE gebruiker_id=?", (user["id"],)).fetchone()

    if request.method == "POST":
        titel      = request.form["titel"]
        teamleden  = request.form["teamleden"]
        doel       = request.form["doel"]
        planning   = request.form["planning"]
        materialen = request.form["materialen"]

        if project:
            conn.execute(
                "UPDATE projecten SET titel=?, teamleden=?, doel=?, planning=?, materialen=? WHERE gebruiker_id=?",
                (titel, teamleden, doel, planning, materialen, user["id"])
            )
        else:
            conn.execute(
                "INSERT INTO projecten (gebruiker_id, titel, teamleden, doel, planning, materialen) VALUES (?, ?, ?, ?, ?, ?)",
                (user["id"], titel, teamleden, doel, planning, materialen)
            )
        conn.commit()
        conn.close()
        flash("Project opgeslagen!")
        return redirect(url_for("student_dashboard"))

    conn.close()
    return render_template("project_instellen.html", project=project)

@app.route("/log/nieuw", methods=["GET", "POST"])
@login_vereist
def nieuw_log():
    user = huidige_gebruiker()
    conn = get_db()
    project = conn.execute("SELECT * FROM projecten WHERE gebruiker_id=?", (user["id"],)).fetchone()

    if not project:
        flash("Stel eerst je project in!")
        conn.close()
        return redirect(url_for("project_instellen"))

    if request.method == "POST":
        wat_gedaan = request.form["wat_gedaan"]
        reflectie  = request.form["reflectie"]
        datum      = str(date.today())

        # weeknummer bepalen (hoeveelste log is dit)
        aantal = conn.execute(
            "SELECT COUNT(*) FROM logs WHERE gebruiker_id=?", (user["id"],)
        ).fetchone()[0]
        weeknummer = aantal + 1

        # AI samenvatting ophalen
        ai_samenvatting = vraag_ollama(project, wat_gedaan)

        # opslaan in database
        conn.execute(
            "INSERT INTO logs (gebruiker_id, weeknummer, datum, wat_gedaan, reflectie, ai_samenvatting) VALUES (?, ?, ?, ?, ?, ?)",
            (user["id"], weeknummer, datum, wat_gedaan, reflectie, ai_samenvatting)
        )
        conn.commit()

        # .md en .txt bestanden aanmaken
        maak_bestanden(user["naam"], weeknummer, project, wat_gedaan, reflectie, ai_samenvatting)

        conn.close()
        flash(f"Week {weeknummer} opgeslagen! Bestanden aangemaakt in students/{user['naam']}/")
        return redirect(url_for("student_dashboard"))
    
    aantal = conn.execute(
        "SELECT COUNT(*) FROM logs WHERE gebruiker_id=?", (user["id"],)
    ).fetchone()[0]
    conn.close()
    return render_template("nieuw_log.html", project=project, logs_aantal=aantal)

@app.route("/log/bewerken/<int:log_id>", methods=["GET", "POST"])
@login_vereist
def bewerk_log(log_id):
    user = huidige_gebruiker()
    conn = get_db()
    log     = conn.execute("SELECT * FROM logs WHERE id=? AND gebruiker_id=?", (log_id, user["id"])).fetchone()
    project = conn.execute("SELECT * FROM projecten WHERE gebruiker_id=?", (user["id"],)).fetchone()

    if not log:
        conn.close()
        flash("Log niet gevonden.")
        return redirect(url_for("student_dashboard"))

    if request.method == "POST":
        wat_gedaan = request.form["wat_gedaan"]
        reflectie  = request.form["reflectie"]

        ai_samenvatting = vraag_ollama(project, wat_gedaan)

        conn.execute(
            "UPDATE logs SET wat_gedaan=?, reflectie=?, ai_samenvatting=? WHERE id=?",
            (wat_gedaan, reflectie, ai_samenvatting, log_id)
        )
        conn.commit()

        # bestanden overschrijven met nieuwe inhoud
        maak_bestanden(user["naam"], log["weeknummer"], project, wat_gedaan, reflectie, ai_samenvatting)

        conn.close()
        flash(f"Week {log['weeknummer']} bijgewerkt! Bestanden overschreven.")
        return redirect(url_for("student_dashboard"))

    conn.close()
    return render_template("bewerk_log.html", log=log)

# ── leerkracht ─────────────────────────────────────────────────────────────────

@app.route("/leerkracht")
@login_vereist
def leerkracht_dashboard():
    if huidige_gebruiker()["rol"] != "leerkracht":
        return redirect(url_for("student_dashboard"))
    conn = get_db()
    studenten = conn.execute("SELECT * FROM gebruikers WHERE rol='student'").fetchall()
    conn.close()
    return render_template("leerkracht_dashboard.html", studenten=studenten)

@app.route("/leerkracht/student/<int:student_id>")
@login_vereist
def bekijk_student(student_id):
    if huidige_gebruiker()["rol"] != "leerkracht":
        return redirect(url_for("student_dashboard"))
    conn = get_db()
    student = conn.execute("SELECT * FROM gebruikers WHERE id=?", (student_id,)).fetchone()
    project = conn.execute("SELECT * FROM projecten WHERE gebruiker_id=?", (student_id,)).fetchone()
    logs = []
    if project:
        logs = conn.execute(
            "SELECT * FROM logs WHERE gebruiker_id=? ORDER BY weeknummer ASC", (student_id,)
        ).fetchall()
    conn.close()
    return render_template("bekijk_student.html", student=student, project=project, logs=logs)

# ── start ──────────────────────────────────────────────────────────────────────

@app.route("/leerkracht/student/<int:student_id>/pdf/<int:log_id>")
@login_vereist
def download_pdf(student_id, log_id):
    if huidige_gebruiker()["rol"] != "leerkracht":
        return redirect(url_for("student_dashboard"))

    conn = get_db()
    student = conn.execute("SELECT * FROM gebruikers WHERE id=?", (student_id,)).fetchone()
    project = conn.execute("SELECT * FROM projecten WHERE gebruiker_id=?", (student_id,)).fetchone()
    log     = conn.execute("SELECT * FROM logs WHERE id=? AND gebruiker_id=?", (log_id, student_id)).fetchone()
    conn.close()

    if not project or not log:
        flash("Gegevens niet gevonden.")
        return redirect(url_for("bekijk_student", student_id=student_id))

    # ── PDF opbouwen in geheugen ──────────────────────────────────────────────
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4,
                            rightMargin=50, leftMargin=50,
                            topMargin=50, bottomMargin=50)

    styles = getSampleStyleSheet()
    titel_stijl   = ParagraphStyle("Titel",   parent=styles["Title"],   fontSize=20, spaceAfter=6)
    hoofd_stijl   = ParagraphStyle("Hoofd",   parent=styles["Heading2"], fontSize=13, textColor=colors.HexColor("#3a7d00"), spaceAfter=4)
    label_stijl   = ParagraphStyle("Label",   parent=styles["Normal"],  fontSize=9,  textColor=colors.grey, spaceAfter=2)
    normaal_stijl = ParagraphStyle("Normaal", parent=styles["Normal"],  fontSize=11, spaceAfter=10, leading=16)
    ai_stijl      = ParagraphStyle("AI",      parent=styles["Normal"],  fontSize=10, textColor=colors.HexColor("#3a7d00"), spaceAfter=10, leading=15)

    story = []

    # Header
    story.append(Paragraph(f"{project['titel']}", titel_stijl))
    story.append(Paragraph(f"Weekrapport — Week {log['weeknummer']} — {student['gebruikersnaam']}", styles["Heading3"]))
    story.append(Paragraph(f"Datum: {log['datum']}", label_stijl))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#c8f135"), spaceAfter=16))

    # Projectinfo
    story.append(Paragraph("Projectinformatie", hoofd_stijl))

    story.append(Paragraph("Teamleden", label_stijl))
    story.append(Paragraph(project["teamleden"] or "—", normaal_stijl))

    story.append(Paragraph("Doelstelling", label_stijl))
    story.append(Paragraph(project["doel"] or "—", normaal_stijl))

    story.append(Paragraph("Planning &amp; deadlines", label_stijl))
    story.append(Paragraph(project["planning"] or "—", normaal_stijl))

    story.append(Paragraph("Benodigde materialen", label_stijl))
    story.append(Paragraph(project["materialen"] or "—", normaal_stijl))

    story.append(HRFlowable(width="100%", thickness=1, color=colors.lightgrey, spaceAfter=16))

    # Weeklog
    story.append(Paragraph(f"Week {log['weeknummer']} — Werkverslag", hoofd_stijl))

    story.append(Paragraph("Wat heb ik gedaan?", label_stijl))
    story.append(Paragraph(log["wat_gedaan"] or "—", normaal_stijl))

    if log["ai_samenvatting"]:
        story.append(Paragraph("AI samenvatting", label_stijl))
        story.append(Paragraph(log["ai_samenvatting"], ai_stijl))

    story.append(HRFlowable(width="100%", thickness=1, color=colors.lightgrey, spaceAfter=16))

    # Reflectie
    story.append(Paragraph("Persoonlijke reflectie", hoofd_stijl))
    story.append(Paragraph(log["reflectie"] or "—", normaal_stijl))

    doc.build(story)
    buffer.seek(0)

    # bestandsnaam: datum_student_weekX.pdf
    bestandsnaam = f"{date.today()}_{student['gebruikersnaam']}_week{log['weeknummer']}.pdf"

    return send_file(buffer, as_attachment=True,
                     download_name=bestandsnaam,
                     mimetype="application/pdf")

if __name__ == "__main__":
    init_db()
    os.makedirs(STUDENTS_MAP, exist_ok=True)
    app.run(debug=True)
