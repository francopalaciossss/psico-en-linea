const panel = document.getElementById("mobile-nav");
const iconoAbrir = document.getElementById("icon-open");
const iconoCerrar = document.getElementById("icon-close");
const boton = document.getElementById("menu-btn");

boton.addEventListener("click", function () {
    const quedoOculta = panel.classList.toggle("hidden");
    const abierto = !quedoOculta;  // si quedoOculta es true, abierto es false
    iconoAbrir.classList.toggle("hidden");
    iconoCerrar.classList.toggle("hidden");
    boton.setAttribute("aria-expanded", abierto);
});

function cerrarMenu() {
    panel.classList.add("hidden");
    iconoAbrir.classList.remove("hidden");
    iconoCerrar.classList.add("hidden");
    boton.setAttribute("aria-expanded", false);
}

const enlaces = panel.querySelectorAll("a");

enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", cerrarMenu);
});
// Actualizar el código de país en el número de teléfono

const code = document.getElementById("dialCode");
const dialDisplay = document.getElementById("dial-display");

dialDisplay.textContent = code.value;

code.addEventListener("change", function () {
    dialDisplay.textContent = code.value;
});

const bookingForm = document.getElementById("booking-form");  //variable constante de todo el form 
const correctName = document.getElementById("name");
const errorName = document.getElementById("name-error");

const mailInput = document.getElementById("email");
const mailError = document.getElementById("email-error");
const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Expresión regular para validar el correo electrónico


const phoneInput = document.getElementById("phone");
const phoneError = document.getElementById("phone-error");

const countryInput = document.getElementById("country");
const countryError = document.getElementById("country-error");

const therapyInput = document.getElementById("therapy");
const therapyError = document.getElementById("therapy-error");


function showError(input, error, message) {
    input.classList.remove("border-sea-200", "focus:border-sea-500", "focus:ring-sea-100");
    input.classList.add("border-red-300", "focus:border-red-400", "focus:ring-red-100");
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
    error.classList.remove("hidden");
}

function clearError(input, error) {
    input.classList.remove("border-red-300", "focus:border-red-400", "focus:ring-red-100");
    input.classList.add("border-sea-200", "focus:border-sea-500", "focus:ring-sea-100");
    input.setAttribute("aria-invalid", "false");
    error.classList.add("hidden");
}

const fields = [
    { input: correctName, error: errorName },
    { input: mailInput, error: mailError },
    { input: phoneInput, error: phoneError },
    { input: countryInput, error: countryError },
    { input: therapyInput, error: therapyError }
];

fields.forEach(function (field) {
    field.input.addEventListener("input", function () {
        clearError(field.input, field.error);
    })
});



bookingForm.addEventListener("submit", function (event) {
    // Evita que el formulario se envíe automáticamente
    event.preventDefault();
    let valid = true;

    // Validar el nombre
    if (correctName.value.trim().length < 2) {
        showError(correctName, errorName, "Ingresá tu nombre.");
        valid = false;
    } else {
        clearError(correctName, errorName)
    }
    // Validar el correo electrónico
    if (!patronCorreo.test(mailInput.value.trim())) {
        showError(mailInput, mailError, "Ingresá un email válido.");
        valid = false;
    } else {
        clearError(mailInput, mailError);
    }
    // Validar el número de teléfono
    if (phoneInput.value.replace(/\D/g, '').length < 8) {
        showError(phoneInput, phoneError, "Ingresá un teléfono válido.");
        valid = false;
    } else {
        clearError(phoneInput, phoneError);
    }
    // Validar el país
    if (countryInput.value.trim().length === 0) {
        showError(countryInput, countryError, "Indicá dónde vivís.");
        valid = false;
    } else {
        clearError(countryInput, countryError);
    }
    // Validar el tipo de terapia
    if (therapyInput.value.trim().length === 0) {
        showError(therapyInput, therapyError, "Elegí un motivo.");
        valid = false;
    } else {
        clearError(therapyInput, therapyError);
    }
    if (!valid) {
        return;
    }
    mandar()
    // Envía el formulario si todos los campos son válidos
});


// constantes para el boton de ---- Solicitar turno ----



const submitBoton = document.getElementById("submit-bt")
const spinner = document.getElementById("submit-spinner")
const label = document.getElementById("submit-label")


//const de error en formulario

const errorForm = document.getElementById("form-error");

//variables para mensaje final

const bookingSuccess = document.getElementById("booking-success")
const successName = document.getElementById("success-name")
const successEmail = document.getElementById("success-email")
const resetBtn = document.getElementById("reset-btn")


function setLoading(cargando) {
    submitBoton.disabled = cargando;
    spinner.classList.toggle("hidden", !cargando);
    label.textContent = cargando ? "Enviando..." : "Solicitar turno";
}

async function mandar() {
    setLoading(true);
    errorForm.classList.add("hidden");
    try {
        const respuesta = await fetch("/enviar", { method: "POST", body: new FormData(bookingForm) });
        const datos = await respuesta.json();

        if (respuesta.ok && datos.ok) {
            const guardarNombre = correctName.value.trim().split(" ")[0];
            const guardaCorreo = mailInput.value.trim();
            bookingForm.reset();
            dialDisplay.textContent = code.value;
            mensajeFinal(guardarNombre, guardaCorreo);
        } else {
            errorForm.classList.remove("hidden");
        }
    } catch (error) {
        console.log("No se pudo conectar", error)
        errorForm.classList.remove("hidden");
    } finally {
        setLoading(false);

    }
}


function mensajeFinal(nombre, correo) {
    successName.textContent = nombre;
    successEmail.textContent = correo;
    bookingForm.classList.add("hidden");
    bookingSuccess.classList.remove("hidden");
}

resetBtn.addEventListener("click", function () {
    bookingForm.classList.remove("hidden");
    bookingSuccess.classList.add("hidden");
});
//-----------------------------------------------

const faqButtons = document.querySelectorAll("#preguntas button");

function setOpenFaq(openIndex) {
    faqButtons.forEach(function(button, index) {
        const faqpanel = document.getElementById("faq-" + index);
        const icon = button.querySelector("svg");
        const isOpen = index === openIndex;

        faqpanel.classList.toggle("hidden", !isOpen);
        icon.classList.toggle("rotate-45", isOpen);
        button.setAttribute("aria-expanded", isOpen);
        
        
    });
}

setOpenFaq(0);

let currentFaq = 0;

faqButtons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        if (currentFaq === index) {
            currentFaq = null;
        } else {
            currentFaq = index;
        }
        setOpenFaq(currentFaq);
    });
});

const siteHeader = document.querySelector("header");

function updateHeader() {
    const scrolled = window.scrollY > 12;
    siteHeader.classList.toggle("bg-mist/90", scrolled);
    siteHeader.classList.toggle("bg-mist", !scrolled);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });