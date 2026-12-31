 import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase Console > Project settings > Your apps ನಿಂದ ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ
const firebaseConfig = {
  apiKey: "AIzaSyAOq6eIYzoi5sAnxUftonSpDb4SWaXL0sU",
  authDomain: "electro-controls.firebaseapp.com",
  projectId: "electro-controls",
  appId: "1:722267974696:web:eab7aa2d2ab825ee05991d"    
};
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const SHOP = { name: "Secure Electro Controls", city: "Sirsi (581401)", phone: "917892369689" };
export const CATS = ["Switches & Sockets","Holders & Lighting","Wires & Cables","PVC Pipes & Fittings","Casing Patti & Fittings","PVC Plates & Boxes","Concealed Boxes","MCB & RCCB","DB Boxes","CCTV & Home Automation","Industrial Automation","Motors & Controller"];
export const $ = id => document.getElementById(id);
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const wa = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;