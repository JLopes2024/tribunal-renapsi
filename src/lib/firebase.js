// Importa as ferramentas do Firebase que acabamos de instalar
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// ⚠️ COLE AQUI AS SUAS CHAVES VERDADEIRAS QUE COPIOU DO FIREBASE:
const firebaseConfig = {
  apiKey: "AIzaSyCbug1TVxmzTAUkEWfUK61AaC5X-WpzNqg",
  authDomain: "tribunal-aprendiz.firebaseapp.com",
  databaseURL: "https://tribunal-aprendiz-default-rtdb.firebaseio.com",
  projectId: "tribunal-aprendiz",
  storageBucket: "tribunal-aprendiz.firebasestorage.app",
  messagingSenderId: "43411578938",
  appId: "1:43411578938:web:cdac67b05f7d622a5c9503"
};

// Liga o motor inicializando o aplicativo
const app = initializeApp(firebaseConfig);

// Cria e exporta a ponte direta com o seu Banco de Dados em Tempo Real
export const db = getDatabase(app);