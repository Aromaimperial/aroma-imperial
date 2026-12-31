import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAoWpRtGnUautyYCG2eH-KjDfnqx8Edv0s",
  authDomain: "aroma-imperial-d8237.firebaseapp.com",
  projectId: "aroma-imperial-d8237",
  storageBucket: "aroma-imperial-d8237.firebasestorage.app",
  messagingSenderId: "97383743390",
  appId: "1:97383743390:web:a7a81bd65ff63ed6cd608f",
  measurementId: "G-71N4MB8P62"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const form = document.querySelector("#login-form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const status = document.querySelector("#status");
const loginButton = document.querySelector("#login-button");
const dashboard = document.querySelector("#dashboard");

function message(text) { status.textContent = text; }
function setBusy(busy) { loginButton.disabled = busy; loginButton.textContent = busy ? "Verificando..." : "Ingresar"; }

async function verifyStaff(user) {
  const snap = await getDoc(doc(db, "staff", user.uid));
  if (!snap.exists()) throw new Error("La cuenta inició sesión, pero todavía no tiene un perfil de personal autorizado.");
  const staff = snap.data();
  if (staff.active !== true) throw new Error("El acceso de esta cuenta está desactivado.");
  const allowed = ["owner","admin","manager","catalog_editor","cashier","warehouse"];
  if (!allowed.includes(staff.role)) throw new Error("El perfil no tiene un rol reconocido.");
  return staff;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setBusy(true);
  message("");
  try {
    const credential = await signInWithEmailAndPassword(auth, email.value.trim(), password.value);
    const staff = await verifyStaff(credential.user);
    document.querySelector("#staff-name").textContent = staff.displayName || credential.user.email || "Personal autorizado";
    document.querySelector("#staff-role").textContent = "Rol: " + staff.role;
    form.hidden = true;
    document.querySelector("#reset-button").hidden = true;
    dashboard.hidden = false;
    message("");
  } catch (error) {
    if (auth.currentUser) await signOut(auth);
    message(error.message || "No fue posible iniciar sesión. Verifica los datos y la configuración.");
  } finally {
    setBusy(false);
  }
});

document.querySelector("#reset-button").addEventListener("click", async () => {
  if (!email.value.trim()) { message("Escribe primero tu correo electrónico."); return; }
  try {
    await sendPasswordResetEmail(auth, email.value.trim());
    message("Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.");
  } catch (error) {
    message("No se pudo solicitar el restablecimiento. Revisa la configuración de Authentication.");
  }
});

document.querySelector("#logout-button").addEventListener("click", async () => {
  await signOut(auth);
  dashboard.hidden = true;
  form.hidden = false;
  document.querySelector("#reset-button").hidden = false;
  password.value = "";
  message("Sesión cerrada.");
});

onAuthStateChanged(auth, async (user) => {
  if (!user) return;
  try {
    const staff = await verifyStaff(user);
    document.querySelector("#staff-name").textContent = staff.displayName || user.email || "Personal autorizado";
    document.querySelector("#staff-role").textContent = "Rol: " + staff.role;
    form.hidden = true;
    document.querySelector("#reset-button").hidden = true;
    dashboard.hidden = false;
  } catch (error) {
    await signOut(auth);
    message(error.message);
  }
});