// Lógica de interfaz y validaciones del lado del cliente

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Inicializa los botones de mostrar/ocultar contraseña
 */
export function initPasswordToggles() {
  const toggleButtons = document.querySelectorAll(".toggle-password");

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const input = document.getElementById(targetId);
      if (!input) return;

      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";

      const eyeOpen = btn.querySelector(".eye-open");
      const eyeClosed = btn.querySelector(".eye-closed");

      if (eyeOpen && eyeClosed) {
        eyeOpen.classList.toggle("hidden", isPassword);
        eyeClosed.classList.toggle("hidden", !isPassword);
      }

      btn.setAttribute("aria-pressed", String(isPassword));
      btn.setAttribute("aria-label", isPassword ? "Ocultar contraseña" : "Mostrar contraseña");
    });
  });
}

/**
 * Muestra un mensaje de error asociado a un campo concreto
 */
export function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(`error-${inputId}`);

  if (input && input.type !== "checkbox") {
    if (message) {
      input.classList.add("input-error");
      input.setAttribute("aria-invalid", "true");
    } else {
      input.classList.remove("input-error");
      input.removeAttribute("aria-invalid");
    }
  }

  if (errorEl) {
    errorEl.textContent = message || "";
  }
}

/**
 * Valida todos los campos del formulario de registro
 * @returns {boolean} true si todo es válido
 */
export function validateRegisterForm() {
  let isValid = true;

  const nombre = document.getElementById("nombre").value.trim();
  const apellidos = document.getElementById("apellidos").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const fechaNacimiento = document.getElementById("fechaNacimiento").value;
  const direccion = document.getElementById("direccion").value.trim();
  const aceptoRGPD = document.getElementById("aceptoRGPD").checked;

  // Nombre
  if (!nombre) {
    setFieldError("nombre", "El nombre es obligatorio.");
    isValid = false;
  } else {
    setFieldError("nombre", "");
  }

  // Apellidos
  if (!apellidos) {
    setFieldError("apellidos", "Los apellidos son obligatorios.");
    isValid = false;
  } else {
    setFieldError("apellidos", "");
  }

  // Email
  if (!email) {
    setFieldError("email", "Introduce tu correo electrónico.");
    isValid = false;
  } else if (!EMAIL_REGEX.test(email)) {
    setFieldError("email", "El formato del correo electrónico no es válido.");
    isValid = false;
  } else {
    setFieldError("email", "");
  }

  // Contraseña
  if (!password) {
    setFieldError("password", "Debes establecer una contraseña.");
    isValid = false;
  } else if (password.length < 8) {
    setFieldError("password", "La contraseña debe tener al menos 8 caracteres.");
    isValid = false;
  } else {
    setFieldError("password", "");
  }

  // Repetición de contraseña
  if (!confirmPassword) {
    setFieldError("confirmPassword", "Repite la contraseña para confirmarla.");
    isValid = false;
  } else if (password !== confirmPassword) {
    setFieldError("confirmPassword", "Las contraseñas no coinciden.");
    isValid = false;
  } else {
    setFieldError("confirmPassword", "");
  }

  // Fecha de nacimiento
  if (!fechaNacimiento) {
    setFieldError("fechaNacimiento", "Indica tu fecha de nacimiento.");
    isValid = false;
  } else {
    const fecha = new Date(fechaNacimiento);
    const hoy = new Date();
    if (fecha >= hoy) {
      setFieldError("fechaNacimiento", "La fecha de nacimiento debe ser anterior a hoy.");
      isValid = false;
    } else {
      setFieldError("fechaNacimiento", "");
    }
  }

  // Dirección postal
  if (!direccion) {
    setFieldError("direccion", "La dirección postal es obligatoria.");
    isValid = false;
  } else {
    setFieldError("direccion", "");
  }

  // RGPD
  if (!aceptoRGPD) {
    setFieldError("aceptoRGPD", "Debes aceptar la política de privacidad para registrarte.");
    isValid = false;
  } else {
    setFieldError("aceptoRGPD", "");
  }

  return isValid;
}

/**
 * Valida los campos del formulario de login
 * @returns {boolean} true si todo es válido
 */
export function validateLoginForm() {
  let isValid = true;

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!email) {
    setFieldError("loginEmail", "Introduce tu correo electrónico.");
    isValid = false;
  } else if (!EMAIL_REGEX.test(email)) {
    setFieldError("loginEmail", "El formato del correo electrónico no es válido.");
    isValid = false;
  } else {
    setFieldError("loginEmail", "");
  }

  if (!password) {
    setFieldError("loginPassword", "Introduce tu contraseña.");
    isValid = false;
  } else {
    setFieldError("loginPassword", "");
  }

  return isValid;
}

// Inicialización automática de toggles al cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
  initPasswordToggles();
});
