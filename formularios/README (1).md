# Proyecto: Sistema de Registro y Autenticación Web con IA y Firebase

## Estructura del proyecto
- `index.html`: Página principal con el icono de acceso en la esquina superior derecha.
- `registro.html`: Formulario de alta de usuarios con validaciones y aviso legal RGPD/LOPDGDD.
- `login.html`: Formulario de autenticación con navegación cruzada.
- `design.md`: Documento de sistema de diseño utilizado como referencia para agentes de IA.
- `css/styles.css` y `css/auth.css`: Hojas de estilo modulares y responsive.
- `js/firebase-config.js`: Configuración del SDK de Firebase (sustituir `firebaseConfig` por tus credenciales).
- `js/validaciones.js`: Expresiones regulares, control de errores en DOM y mostrar/ocultar contraseña.
- `js/auth-service.js`: Registro en Firebase Auth, almacenamiento de perfil en Firestore y registro de accesos.
- `firestore.rules`: Reglas de seguridad recomendadas para Cloud Firestore.

## Pasos para ponerlo en marcha
1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/).
2. Activa **Authentication** -> Proveedor **Correo electrónico/contraseña**.
3. Crea una base de datos **Cloud Firestore** y pega el contenido de `firestore.rules` en la pestaña *Reglas*.
4. Copia el objeto `firebaseConfig` de la configuración de tu app web en Firebase y pégalo en `js/firebase-config.js`.
5. Abre el proyecto con **Live Server** en Visual Studio Code (los módulos ES requieren servidor HTTP local).
