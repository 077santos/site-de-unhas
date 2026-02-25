import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    onSnapshot,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDsHmolc0W2ak6CjcpVr_inPT5xIq-Ml4A",
  authDomain: "agenda-unhas-289db.firebaseapp.com",
  projectId: "agenda-unhas-289db",
  storageBucket: "agenda-unhas-289db.firebasestorage.app",
  messagingSenderId: "362817015721",
  appId: "1:362817015721:web:b2c6ed03cf4994b57afeb8"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const agendaRef = collection(db, "agendamentos");

const horariosDisponiveis = [
  "08:00", "09:00", "10:00", 
  "11:00", "14:00", "15:00",
  "16:00", "17:00", "18:00",
];

const lista = document.getElementById("listaAgendamentos");
const mensagem = document.getElementById("mensagem");

onSnapshot(agendaRef, (snapshot) => {

    const horariosOcupados = snapshot.docs.map(doc => doc.data().horario);

    lista.innerHTML = "";

    horariosDisponiveis.forEach(horario => {

        if (!horariosOcupados.includes(horario)) {

            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `<strong>${horario}</strong> • Disponível ✨`;

            lista.appendChild(card);
        }
    });
});

document.getElementById("btnAgendar").addEventListener("click", async () => {

    mensagem.textContent = "";

    const nome = document.getElementById("nome").value;
    const numero = document.getElementById("numero").value;
    const horario = document.getElementById("horario").value;

    if (!nome || !numero || !horario) {
        mensagem.textContent = "Preencha todos os campos";
        return;
    }

    try {

        const q = query(agendaRef, where("horario", "==", horario));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
            mensagem.textContent = "Horário indisponível";
            return;
        }

        await addDoc(agendaRef, { 
            nome, 
            numero, 
            horario, 
            criado: Date.now() 
        });

        mensagem.textContent = "Horário agendado ✨";

        document.getElementById("nome").value = "";
        document.getElementById("numero").value = "";
        document.getElementById("horario").value = "";

    } catch (erro) {

        console.error("Erro Firebase:", erro);
        mensagem.textContent = "Erro ao agendar ⚠️";
    }
});
