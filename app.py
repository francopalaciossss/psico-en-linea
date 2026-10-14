from flask import Flask, render_template, request, jsonify
import re 
import os 
from dotenv import load_dotenv
from email.message import EmailMessage
import smtplib
import  ssl
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

#.\tailwindcss.exe -i ./static/css/input.css -o ./static/css/styles.css --watch

load_dotenv()  # Cargar variables de entorno desde el archivo .env
contact_mail = os.getenv('MAIL_DESTINO')  # Obtener la variable de entorno MAIL_DESTINO
mail_user = os.getenv('MAIL_USER')  # Obtener la variable de entorno MAIL_USER
mail_password = os.getenv('MAIL_PASSWORD')  # Obtener la variable de entorno MAIL_PASSWORD



app = Flask(__name__)

limiter = Limiter(
    get_remote_address, 
    app = app,
    storage_uri="memory://",
)

nav_links = [
    {"label": "Nosotros", "href": "#nosotros"},
    {"label": "Servicios", "href": "#servicios"},
    {"label": "Cómo funciona", "href": "#proceso"},
    {"label": "Preguntas", "href": "#preguntas"}
]

about_points = [
    {"title": "Profesionales matriculados", "text": "Todo nuestro equipo está formado en universidades argentinas y cuenta con matrícula vigente."},
    {"title": "Enfoques diversos", "text": "Cognitivo-conductual y psicoanálisis."},
    {"title": "Confidencialidad total", "text": "Plataformas de videollamada seguras y secreto profesional en cada encuentro."}
]

services = [
    {"title": "Terapia individual", "text": "Un espacio propio para trabajar lo que te preocupa, a tu ritmo.", "tag": "Adultos"},
    {"title": "Ansiedad y estrés", "text": "Herramientas concretas para manejar la angustia, el insomnio y los ataques de pánico.", "tag": "Más consultado"},
    {"title": "Terapia de pareja", "text": "Mejorar la comunicación, atravesar crisis y tomar decisiones juntos.", "tag": "Parejas"},
    {"title": "Duelo y pérdidas", "text": "Un lugar seguro para transitar pérdidas, separaciones o cambios de vida.", "tag": "Adultos"}
]

steps = [
    {"title": "Contanos qué te pasa", "text": "Completá el formulario o escribinos por mail o Instagram. Te respondemos en el día."},
    {"title": "Te asignamos un profesional", "text": "Elegimos al psicólogo/a que mejor se ajusta a tu consulta, horario y zona horaria."},
    {"title": "Empezás tu terapia", "text": "Sesiones de 50 minutos por videollamada, desde tu casa o donde te sientas cómodo/a."}
]

therapy_types = [
    "Terapia individual",
    "Ansiedad y estrés",
    "Terapia de pareja",
    "Duelo y pérdidas",
    "No estoy seguro/a"
]

dial_codes = [
    { "country": "Argentina", "code": "+54" },
  { "country": "Uruguay", "code": "+598" },
  { "country": "Chile", "code": "+56" },
  { "country": "Paraguay", "code": "+595" },
  { "country": "Bolivia", "code": "+591" },
  { "country": "Brasil", "code": "+55" },
  { "country": "Perú", "code": "+51" },
  { "country": "Colombia", "code": "+57" },
  { "country": "Venezuela", "code": "+58" },
  { "country": "Ecuador", "code": "+593" },
  { "country": "México", "code": "+52" },
  { "country": "España", "code": "+34" },
  { "country": "Italia", "code": "+39" },
  { "country": "Francia", "code": "+33" },
  { "country": "Alemania", "code": "+49" },
  { "country": "Reino Unido", "code": "+44" },
  { "country": "Estados Unidos / Canadá", "code": "+1" },
  { "country": "Australia", "code": "+61" }
]

codigos_validos = [pais["code"] for pais in dial_codes]

faqs = [{"q": "¿La terapia online es tan efectiva como la presencial?", "a": "Sí. Las investigaciones muestran resultados equivalentes para la mayoría de las consultas, como ansiedad, depresión o problemas de pareja. Además, te ahorrás traslados y podés sostener el tratamiento aunque viajes o te mudes." },
        {"q": "¿Cuánto dura cada sesión y con qué frecuencia?", "a": "Cada sesión dura 50 minutos. Lo habitual es una vez por semana, aunque la frecuencia se acuerda con tu profesional según tu situación."},
        {"q": "¿Qué necesito para conectarme?", "a": "Una computadora, tablet o celular con cámara, una conexión a internet estable y un lugar tranquilo donde puedas hablar con privacidad."}
        ]


@app.route('/')
def index():
    return render_template('index.html', nav_links=nav_links, about_points=about_points, services=services,
                            steps=steps, contact_mail=contact_mail, therapy_types=therapy_types,
                              dial_codes=dial_codes, faqs=faqs)
    
@app.route('/enviar', methods=['POST'])

@limiter.limit("5 per minute;30 per hour")

def enviar():

    trampa= request.form.get("extra_info", "")
    if trampa:
        return jsonify({"ok": True})

    nombre = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()
    pais = request.form.get("country", "").strip()
    telefono = request.form.get("phone", "").strip()
    terapia = request.form.get("therapy", "")
    mensaje = request.form.get("message", "").strip()[:2000]
    codigo_pais = request.form.get("dialCode", "").strip()

    errors = {}

    if len(nombre) < 2:
        errors["name"] = "Ingresá tu nombre."

    if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email):
        errors["email"] = "Ingresá un email válido."

    if len(pais) == 0:
        errors["country"] = "Indicá dónde vivís."

    if codigo_pais not in codigos_validos or len(re.sub(r"\D", "", telefono)) < 8:
        errors["phone"] = "Ingresá un teléfono válido."

    if terapia not in therapy_types:
        errors["therapy"] = "Elegí un motivo."

    if errors:
        return jsonify({"ok": False, "errors": errors}), 400

    email_message = f"""Nueva solicitud:

Nombre: {nombre}
Email: {email}
País: {pais}
Teléfono: {codigo_pais} {telefono}
Terapia: {terapia}
Mensaje: {mensaje}
"""

    carta = EmailMessage()
    carta["Subject"] = "Nueva solicitud de turno - Psico En Línea"
    carta["From"] = mail_user
    carta["To"] = contact_mail
    carta["Reply-To"] = email
    carta.set_content(email_message)
    
    contexto = ssl.create_default_context()

    try:
        with smtplib.SMTP("smtp.gmail.com", 465, timeout=15) as conexion:
            conexion.starttls(context=contexto)
            conexion.login(mail_user, mail_password)
            conexion.send_message(carta)

    except Exception as error:
        print("Error al enviar el correo:", error)
        return jsonify({"ok": False, "error": "No pudimos enviar tu solicitud."}), 500

    return jsonify({"ok": True})

@app.errorhandler(429)
def demasiados_intentos(error):
    return jsonify({"ok": False, "error": "Demasiados intentos. Probá de nuevo en unos minutos."}), 429
    

if __name__ == '__main__':
    app.run(debug=True)

