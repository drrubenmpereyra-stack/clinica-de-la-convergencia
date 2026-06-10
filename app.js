// --- CONFIGURACIÓN FIREBASE ---
const firebaseConfig = {
  apiKey: "AIzaSyD47_2UtWLFI_VRVvvXVAqn4zZzZ4d1ggo",
  authDomain: "av-clinica-convergencia.firebaseapp.com",
  databaseURL: "https://av-clinica-convergencia-default-rtdb.firebaseio.com",
  projectId: "av-clinica-convergencia",
  storageBucket: "av-clinica-convergencia.firebasestorage.app",
  messagingSenderId: "939404425675",
  appId: "1:939404425675:web:8cfae157099efabd741e4e",
  measurementId: "G-PQZ309G4NY"
};

// Inicialización
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const CONFIGURACION_USUARIOS = [
    { user: "DRPEREYRA", pass: "235689", nombre: "Dr. Rubén M. Pereyra", rol: "admin" },
    { user: "RIOS", pass: "R305", nombre: "Rios Graciela", rol: "alumno" }
];

let usuarioActual = null;

// --- LÓGICA DE LOGIN ---
function renderLogin() {
    document.getElementById('main-view').innerHTML = `
        <h2>Login</h2>
        <input id="inUser" placeholder="Usuario">
        <input id="inPass" type="password" placeholder="Contraseña">
        <button onclick="verificarLogin()">Ingresar</button>
    `;
}

window.verificarLogin = () => {
    const u = document.getElementById('inUser').value;
    const p = document.getElementById('inPass').value;
    const user = CONFIGURACION_USUARIOS.find(x => x.user === u && x.pass === p);
    
    if (user) {
        usuarioActual = user;
        mostrarDashboard();
    } else {
        alert("Usuario o contraseña incorrectos");
    }
};

window.mostrarDashboard = () => {
    document.getElementById('main-view').innerHTML = `
        <h2>Bienvenido, ${usuarioActual.nombre}</h2>
        <button onclick="mostrarEncuentros()">Ver Encuentros</button>
    `;
};

// --- LÓGICA DE ENCUENTROS ---
window.mostrarEncuentros = async () => {
    const contenedor = document.getElementById('main-view');
    let html = `<h2>Encuentros</h2>`;
    
    if (usuarioActual.rol === 'admin') {
        html += `<button onclick="renderFormulario()">Cargar Nuevo Encuentro</button>`;
    }
    html += `<div id="lista-encuentros">Cargando datos...</div>`;
    contenedor.innerHTML = html;
    
    try {
        const snapshot = await db.collection("encuentros").get();
        let lista = "";
        snapshot.forEach(doc => {
            const e = doc.data();
            lista += `<div class="card">
                <h3>${e.nombre}</h3>
                <button onclick="window.open('${e.meet}', '_blank')">Ir a Meet</button>
            </div>`;
        });
        document.getElementById('lista-encuentros').innerHTML = lista || "<p>No hay encuentros.</p>";
    } catch (error) {
        console.error("Error:", error);
        document.getElementById('lista-encuentros').innerHTML = "Error al cargar.";
    }
};

window.renderFormulario = () => {
    document.getElementById('main-view').innerHTML = `
        <h2>Cargar Encuentro</h2>
        <input id="inNombre" placeholder="Nombre">
        <input id="inMeet" placeholder="Link de Meet">
        <button onclick="guardarEncuentro()">Guardar</button>
    `;
};

window.guardarEncuentro = async () => {
    const nombre = document.getElementById('inNombre').value;
    const meet = document.getElementById('inMeet').value;
    await db.collection("encuentros").add({ nombre, meet });
    alert("Guardado correctamente");
    mostrarEncuentros();
};

// Arrancar al cargar la página
document.addEventListener('DOMContentLoaded', renderLogin);