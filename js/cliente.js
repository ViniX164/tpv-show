import { db } from "./firebase.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const nomeInput = document.getElementById("nomeCliente");
const qtdInput = document.getElementById("quantidade");
const valorTotal = document.getElementById("valorTotal");
const btnComprar = document.getElementById("btnComprar");
const areaQR = document.getElementById("areaQR");
const codigoTexto = document.getElementById("codigoTexto");

// Atualiza valor total
qtdInput.addEventListener("input", () => {
  valorTotal.innerText = `R$ ${(qtdInput.value * 200).toFixed(2)}`;
});

// Comprar ingresso
btnComprar.addEventListener("click", async () => {
  const nome = nomeInput.value.trim();
  const quantidade = Number(qtdInput.value);

  if (!nome || quantidade < 1) {
    alert("Preencha corretamente");
    return;
  }

  // Gera código único de 5 dígitos
  const codigo = Math.floor(10000 + Math.random() * 90000).toString();

  const ingresso = {
    nome,
    quantidade,
    codigo,
    usado: false,
    criadoEm: Date.now()
  };

  try {
    // Salva no Firestore
    await setDoc(doc(db, "ingressos", codigo), ingresso);

    // Limpa QR antigo
    areaQR.innerHTML = "";

    // Mostra código
    codigoTexto.innerText = `Código: ${codigo}`;

    // Gera QR Code (somente o código)
    new QRCode(areaQR, {
      text: codigo,
      width: 220,
      height: 220
    });

  } catch (erro) {
    console.error(erro);
    alert("Erro ao gerar ingresso");
  }
});
