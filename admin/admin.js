import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, getDocs, collection, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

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
const $ = (selector) => document.querySelector(selector);
const form = $("#login-form"), email = $("#email"), password = $("#password");
const status = $("#status"), loginButton = $("#login-button"), dashboard = $("#dashboard");
let currentStaff = null, products = [], editingId = null;

function message(value) { status.textContent = value; }
function catalogMessage(value) { $("#catalog-status").textContent = value; }
function setBusy(busy) { loginButton.disabled = busy; loginButton.textContent = busy ? "Verificando..." : "Ingresar"; }
function canManageCatalog(role) { return ["owner","admin","manager","catalog_editor"].includes(role); }

async function verifyStaff(user) {
  const snap = await getDoc(doc(db, "staff", user.uid));
  if (!snap.exists()) throw new Error("La cuenta inició sesión, pero no tiene un perfil de personal autorizado.");
  const staff = snap.data();
  if (staff.active !== true) throw new Error("El acceso de esta cuenta está desactivado.");
  const allowed = ["owner","admin","manager","catalog_editor","cashier","warehouse"];
  if (!allowed.includes(staff.role)) throw new Error("El perfil no tiene un rol reconocido.");
  return staff;
}
function showDashboard(user, staff) {
  currentStaff = staff;
  $("#staff-name").textContent = staff.displayName || user.email || "Personal autorizado";
  $("#staff-role").textContent = "Rol: " + staff.role;
  $("#open-catalog").hidden = !canManageCatalog(staff.role);
  form.hidden = true; $("#reset-button").hidden = true; dashboard.hidden = false;
}
function slugify(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
function showHome() { $("#catalog-view").hidden = true; $("#home-view").hidden = false; }
function showCatalog() { $("#home-view").hidden = true; $("#catalog-view").hidden = false; $("#product-editor").hidden = true; loadProducts(); }
function closeEditor() { editingId = null; $("#product-editor").hidden = true; $("#product-form").reset(); $("#presentation-50").checked = true; $("#presentation-30").checked = true; $("#price-50").value = 40000; $("#price-30").value = 25000; $("#product-active").checked = true; }
function escapeText(value) { return String(value ?? ""); }
function renderProducts() {
  const host = $("#product-list"); host.replaceChildren();
  const needle = $("#catalog-search").value.trim().toLocaleLowerCase("es");
  const visible = products.filter(p => String(p.name || "").toLocaleLowerCase("es").includes(needle)).sort((a,b)=>(a.sortOrder||0)-(b.sortOrder||0));
  if (!visible.length) { const empty=document.createElement("p"); empty.className="muted"; empty.textContent=products.length ? "No hay resultados para esa búsqueda." : "Todavía no hay productos en Firestore. Puedes crear el primero o importar el catálogo después de revisarlo."; host.append(empty); return; }
  for (const p of visible) {
    const card=document.createElement("article"); card.className="product-row";
    const info=document.createElement("div"); info.className="product-info";
    const name=document.createElement("strong"); name.textContent=p.name || "Producto sin nombre";
    const meta=document.createElement("span"); meta.textContent=[p.category || "Sin categoría", (p.presentations||[]).map(x=>x.sizeMl+" ml").join(" · ") || "Sin presentación", p.published ? "Publicado" : "Borrador", p.active === false ? "Inactivo" : "Activo"].join(" · ");
    info.append(name,meta);
    const actions=document.createElement("div"); actions.className="product-actions";
    const edit=document.createElement("button"); edit.type="button"; edit.className="small-button secondary"; edit.textContent="Editar"; edit.addEventListener("click",()=>editProduct(p.id));
    const toggle=document.createElement("button"); toggle.type="button"; toggle.className="small-button secondary"; toggle.textContent=p.active === false ? "Activar" : "Desactivar"; toggle.addEventListener("click",()=>toggleProduct(p.id));
    actions.append(edit,toggle); card.append(info,actions); host.append(card);
  }
}
async function loadProducts() {
  catalogMessage("Consultando Firestore...");
  try {
    const snap=await getDocs(collection(db,"catalogProducts"));
    products=snap.docs.map(item=>({id:item.id,...item.data()}));
    renderProducts(); catalogMessage("Productos encontrados: "+products.length+".");
  } catch(error) {
    catalogMessage("No se pudo leer el catálogo: "+(error.code || error.message || "error desconocido")+". Verifica las reglas de Firestore y el acceso de tu cuenta.");
  }
}
function newProduct() {
  closeEditor(); $("#editor-title").textContent="Nuevo producto"; $("#product-editor").hidden=false; $("#product-name").focus();
}
function editProduct(id) {
  const p=products.find(item=>item.id===id); if(!p) return;
  editingId=id; $("#editor-title").textContent="Editar producto";
  $("#product-name").value=p.name||""; $("#product-category").value=p.category||"Unisex"; $("#product-family").value=p.family||"Por completar"; $("#product-notes").value=p.notes||"";
  $("#product-card").value=p.images?.cardPath||""; $("#product-olfactory").value=p.images?.olfactoryPath||"";
  const p50=(p.presentations||[]).find(x=>x.sizeMl===50), p30=(p.presentations||[]).find(x=>x.sizeMl===30);
  $("#presentation-50").checked=!!p50; $("#presentation-30").checked=!!p30;
  $("#price-50").value=p50?.unitPrice ?? 40000; $("#price-30").value=p30?.unitPrice ?? 25000; $("#product-active").checked=p.active!==false;
  $("#product-editor").hidden=false; $("#product-editor").scrollIntoView({behavior:"smooth",block:"start"});
}
async function toggleProduct(id) {
  const p=products.find(item=>item.id===id); if(!p) return;
  const next=p.active===false;
  if(!confirm((next?"¿Activar":"¿Desactivar")+" "+p.name+"?")) return;
  try {
    await setDoc(doc(db,"catalogProducts",id),{active:next,updatedAt:serverTimestamp()},{merge:true});
    catalogMessage("Estado actualizado."); await loadProducts();
  } catch(error) { catalogMessage("No se pudo actualizar: "+(error.code||error.message)); }
}
$("#product-form").addEventListener("submit",async event=>{
  event.preventDefault();
  if(!currentStaff || !canManageCatalog(currentStaff.role)) { catalogMessage("Tu cuenta no tiene permiso para administrar el catálogo."); return; }
  const name=$("#product-name").value.trim(), id=editingId||slugify(name);
  if(!name||!id) { catalogMessage("Escribe un nombre válido."); return; }
  const presentations=[];
  if($("#presentation-50").checked) presentations.push({sizeMl:50,unitPrice:Number($("#price-50").value),active:true});
  if($("#presentation-30").checked) presentations.push({sizeMl:30,unitPrice:Number($("#price-30").value),active:true});
  if(!presentations.length) { catalogMessage("Selecciona al menos una presentación."); return; }
  if(presentations.some(p=>!Number.isFinite(p.unitPrice)||p.unitPrice<0)) { catalogMessage("Revisa los precios de las presentaciones."); return; }
  const existing=products.find(p=>p.id===id);
  if(!editingId && existing) {
    catalogMessage("Ya existe una referencia con ese nombre o identificador. Busca el producto en la lista y edítalo para evitar reemplazarlo.");
    return;
  }
  const payload={
    name,category:$("#product-category").value,family:$("#product-family").value.trim()||"Por completar",
    notes:$("#product-notes").value.trim(),
    images:{cardPath:$("#product-card").value.trim(),olfactoryPath:$("#product-olfactory").value.trim()},
    presentations,published:existing?.published===true,active:$("#product-active").checked,
    sortOrder:existing?.sortOrder ?? products.length+1,updatedAt:serverTimestamp()
  };
  if(!existing) payload.createdAt=serverTimestamp();
  const save=$("#save-product"); save.disabled=true; save.textContent="Guardando...";
  try {
    await setDoc(doc(db,"catalogProducts",id),payload,{merge:false});
    catalogMessage("Producto guardado en Firestore."); closeEditor(); await loadProducts();
  } catch(error) { catalogMessage("No se pudo guardar: "+(error.code||error.message||"error desconocido")+"."); }
  finally { save.disabled=false; save.textContent="Guardar producto"; }
});

form.addEventListener("submit",async event=>{
  event.preventDefault(); setBusy(true); message("");
  try { const credential=await signInWithEmailAndPassword(auth,email.value.trim(),password.value); const staff=await verifyStaff(credential.user); showDashboard(credential.user,staff); }
  catch(error) { if(auth.currentUser) await signOut(auth); message(error.message||"No fue posible iniciar sesión. Verifica los datos y la configuración."); }
  finally { setBusy(false); }
});
$("#reset-button").addEventListener("click",async()=>{
  if(!email.value.trim()){message("Escribe primero tu correo electrónico.");return;}
  try{await sendPasswordResetEmail(auth,email.value.trim());message("Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.");}
  catch{message("No se pudo solicitar el restablecimiento. Revisa la configuración de Authentication.");}
});
$("#logout-button").addEventListener("click",async()=>{await signOut(auth);currentStaff=null;dashboard.hidden=true;form.hidden=false;$("#reset-button").hidden=false;password.value="";showHome();message("Sesión cerrada.");});
$("#open-catalog").addEventListener("click",showCatalog);
$("#back-home").addEventListener("click",()=>{closeEditor();showHome();});
$("#new-product").addEventListener("click",newProduct);
$("#cancel-edit").addEventListener("click",closeEditor);
$("#catalog-search").addEventListener("input",renderProducts);
onAuthStateChanged(auth,async user=>{
  if(!user) return;
  try{const staff=await verifyStaff(user);showDashboard(user,staff);}
  catch(error){await signOut(auth);message(error.message);}
});