import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Keep the existing Firebase project configuration. Never put service-account
// credentials or private keys in browser code.
const firebaseConfig = {
  apiKey: "AIzaSyAOq6eIYzoi5sAnxUftonSpDb4SWaXL0sU",
  authDomain: "electro-controls.firebaseapp.com",
  projectId: "electro-controls",
  appId: "1:722267974696:web:eab7aa2d2ab825ee05991d"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const SHOP = {
  name: "Secure Electro Controls",
  city: "Sirsi (581401)",
  phone: "917892369689",
  address: "Sirsi, Karnataka - 581401"
};
export const CATS = [
  "Switches & Sockets", "Holders & Lighting", "Wires & Cables",
  "PVC Pipes & Fittings", "Casing Patti & Fittings", "PVC Plates & Boxes",
  "Concealed Boxes", "MCB & RCCB", "DB Boxes", "CCTV & Home Automation",
  "Industrial Automation", "Motors & Controller", "Hardware"
];
export const $ = id => document.getElementById(id);
export const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const wa = (phone, message) => `https://wa.me/${String(phone).replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
