// Integración con Firebase Authentication y Cloud Firestore
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  setDoc,
  addDoc,
  collection,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { auth, db } from "./firebase-config.js";
import { validateRegisterForm, validateLoginForm } from "./validaciones.js";

function showAlert(message, type = "error") {
  const alertBox = document.getElementById("formAlert");
  if (!alertBox) return;
  alertBox.textContent = message;
  alertBox.className = `alert alert-${type}`;
  alertBox.classList.remove("hidden");
}

function mapFirebaseError(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "Ya existe una cuenta registrada con este correo electrónico.";
    case "auth/invalid-email":
      return "El formato del correo electrónico no es válido.";
    case "auth/weak-password":
      return "La contraseña es demasiado débil (mínimo 6-8 caracteres).";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Correo electrónico o contraseña incorrectos.";
    case "auth/too-many-requests":
      return "Demasiados intentos fallidos. Inténtalo de nuevo más tarde.";
    default:
      return "Error de autenticación. Verifica la configuración de Firebase.";
  }
}

// 1. Gestión del formulario de REGISTRO
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!validateRegisterForm()) return;

    const submitBtn = document.getElementById("submitBtn");
    submitBtn.disabled = true;
    submitBtn.querySelector("span").textContent = "Creando cuenta...";

    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;
    const telefono = document.getElementById("telefono").value.trim();
    const direccion = document.getElementById("direccion").value.trim();

    try {
      // Crear credenciales en Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Guardar datos adicionales en Cloud Firestore (NUNCA la contraseña)
      await setDoc(doc(db, "usuarios", user.uid), {
        nombre,
        apellidos,
        email,
        fechaNacimiento,
        telefono: telefono || null,
        direccionPostal: direccion,
        aceptoRGPD: true,
        fechaRegistro: serverTimestamp()
      });

      // Registrar primer acceso
      await addDoc(collection(db, "historial_accesos"), {
        uid: user.uid,
        email: user.email,
        tipo: "registro_e_inicio",
        fechaAcceso: serverTimestamp()
      });

      showAlert("¡Registro completado correctamente! Redirigiendo...", "success");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    } catch (error) {
      console.error("Error en registro:", error);
      showAlert(mapFirebaseError(error.code), "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector("span").textContent = "Crear cuenta";
    }
  });
}

// 2. Gestión del formulario de LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!validateLoginForm()) return;

    const submitBtn = document.getElementById("loginSubmitBtn");
    submitBtn.disabled = true;
    submitBtn.querySelector("span").textContent = "Verificando...";

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Registrar fecha y hora de acceso en Firestore
      await addDoc(collection(db, "historial_accesos"), {
        uid: user.uid,
        email: user.email,
        tipo: "login",
        fechaAcceso: serverTimestamp()
      });

      showAlert("Acceso correcto. Redirigiendo a la aplicación...", "success");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1200);
    } catch (error) {
      console.error("Error en login:", error);
      showAlert(mapFirebaseError(error.code), "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector("span").textContent = "Entrar";
    }
  });
}

// 3. Estado de sesión en index.html
const sessionStatus = document.getElementById("sessionStatus");
const userActions = document.getElementById("userActions");

if (sessionStatus || userActions) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      if (sessionStatus) {
        sessionStatus.textContent = `Sesión iniciada como: ${user.email}`;
        sessionStatus.classList.remove("hidden");
      }
      if (userActions) {
        userActions.innerHTML = `
          <button type="button" id="logoutBtn" class="user-icon-btn" title="Cerrar sesión">
            <span>Salir (${user.email.split("@")[0]})</span>
          </button>
        `;
        document.getElementById("logoutBtn").addEventListener("click", async () => {
          await signOut(auth);
          window.location.reload();
        });
      }
    }
  });
}
