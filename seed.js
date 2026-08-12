import { readFile } from "node:fs/promises";
import { initializeApp } from "firebase/app";
import {
  doc,
  collection,
  getFirestore,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";

const envText = await readFile(".env", "utf8");
const env = Object.fromEntries(
  envText
    .split(/\r?\n/)
    .filter((line) => line.trim() && !line.trim().startsWith("#"))
    .map((line) => {
      const separator = line.indexOf("=");
      const key = line.slice(0, separator).trim();
      const value = line
        .slice(separator + 1)
        .trim()
        .replace(/^['"]|['"]$/g, "");
      return [key, value];
    }),
);

const fromEnv = (key) => env[`VITE_FIREBASE_${key}`] ?? env[`FIREBASE_${key}`];
const firebaseConfig = {
  apiKey: fromEnv("API_KEY"),
  authDomain: fromEnv("AUTH_DOMAIN"),
  projectId: fromEnv("PROJECT_ID"),
  storageBucket: fromEnv("STORAGE_BUCKET"),
  messagingSenderId: fromEnv("MESSAGING_SENDER_ID"),
  appId: fromEnv("APP_ID"),
};

if (Object.values(firebaseConfig).some((value) => !value)) {
  throw new Error("Faltan credenciales de Firebase en .env.");
}

const products = [
  [
    "Vela Luna",
    "Vela de soja con notas de higo y sándalo.",
    890,
    12,
    "aromas",
    "photo-1739435096740-019a018fcdb3",
  ],
  [
    "Difusor Bruma",
    "Aroma de té blanco y madera de cedro.",
    1150,
    8,
    "aromas",
    "photo-1732229035217-e7e42f61af4b",
  ],
  [
    "Vela Sol",
    "Cítricos luminosos para las mañanas lentas.",
    790,
    15,
    "aromas",
    "photo-1640095889747-2090ee12fa7d",
  ],
  [
    "Spray Lino",
    "Bruma textil de lavanda y eucalipto.",
    690,
    10,
    "aromas",
    "photo-1778530207659-0574c49eca07",
  ],
  [
    "Jarrón Terra",
    "Cerámica mate para flores o ramas secas.",
    1590,
    7,
    "objetos",
    "photo-1610701596007-11502861dcfa",
  ],
  [
    "Bandeja Oliva",
    "Madera natural para ordenar rituales cotidianos.",
    1290,
    9,
    "objetos",
    "photo-1616486338812-3dadae4b4ace",
  ],
  [
    "Espejo Arco",
    "Espejo de líneas simples con borde de madera.",
    2890,
    4,
    "objetos",
    "photo-1618220179428-22790b461013",
  ],
  [
    "Cuenco Río",
    "Cuenco artesanal de gres esmaltado.",
    980,
    11,
    "objetos",
    "photo-1612196808214-b8e1d6145a8c",
  ],
  [
    "Manta Niebla",
    "Algodón lavado para tardes tranquilas.",
    2190,
    5,
    "textiles",
    "photo-1516894780606-8d6bf03297cf",
  ],
  [
    "Almohadón Lima",
    "Lino suave en tono verde apagado.",
    1190,
    13,
    "textiles",
    "photo-1531877025030-f7696a50770f",
  ],
  [
    "Toalla Nube",
    "Toalla de baño gruesa y absorbente.",
    1490,
    6,
    "textiles",
    "photo-1600369672770-985fd30004eb",
  ],
  [
    "Lámpara Órbita",
    "Luz cálida para acompañar tu mesa de noche.",
    3290,
    3,
    "iluminacion",
    "photo-1507473885765-e6ed057f782c",
  ],
  [
    "Lámpara Cauce",
    "Lámpara de pie con pantalla de lino.",
    4690,
    2,
    "iluminacion",
    "photo-1580130281320-0ef0754f2bf7",
  ],
  [
    "Lámpara Duna",
    "Lámpara de mesa en cerámica crema.",
    2790,
    5,
    "iluminacion",
    "photo-1517991104123-1d56a6e81ed9",
  ],
  [
    "Portavelas Iris",
    "Vidrio coloreado para velas pequeñas.",
    590,
    18,
    "objetos",
    "photo-1522416980159-08bcd2e9d651",
  ],
  [
    "Manta Olmo",
    "Tejido grueso en tono tierra.",
    2490,
    4,
    "textiles",
    "photo-1517677208171-0bc6725a3e60",
  ],
  [
    "Vela Musgo",
    "Notas verdes, húmedas y envolventes.",
    890,
    10,
    "aromas",
    "photo-1696050610749-ef44dc125245",
  ],
  [
    "Lámpara Luna",
    "Pantalla de papel para una luz suave.",
    1990,
    7,
    "iluminacion",
    "photo-1524484485831-a92ffc0de03f",
  ],
].map(([title, description, price, stock, category, imageId]) => ({
  title,
  description,
  price,
  stock,
  category,
  image: `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=900&q=85`,
}));

const db = getFirestore(initializeApp(firebaseConfig));
const batch = writeBatch(db);
const productsCol = collection(db, "products");

products.forEach(({ id, ...product }) => {
  // create document with automatic ID
  batch.set(doc(productsCol), { ...product, updatedAt: serverTimestamp() });
});

await batch.commit();
console.log(`Se cargaron ${products.length} productos en Firestore.`);
