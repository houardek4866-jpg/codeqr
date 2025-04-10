import React, { useState, useRef } from "react";
import QRGenerator from "./components/QRGenerator";
import { QRCodeCanvas } from 'qrcode.react';
import jsPDF from "jspdf";
import "./styles/App.css";

function App() {
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [encryption, setEncryption] = useState("WPA");
  const [showQR, setShowQR] = useState(false);
  const qrRef = useRef(null);

  const handleGenerate = () => {
    if (!ssid.trim()) {
      alert("Veuillez entrer le nom du réseau (SSID)");
      return;
    }
    setShowQR(true);
  };

  const getQRValue = () => {
    return `WIFI:T:${encryption};S:${ssid};P:${password};;`;
  };

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas) return;
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = `QRCode-WiFi-${ssid || "réseau"}.png`;
    link.click();
  };

  const downloadAsPDF = () => {
    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas) return;
  
    const imageData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
  
    // ---- Logo centré et réduit ----
    pdf.addImage('/img/azura.png', "PNG", 85, 10, 40, 40); // Logo réduit et centré
    
    // ---- Style du titre ----
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(26);
    pdf.setTextColor("#2c3e50"); // Bleu foncé élégant
    pdf.text("QR Code Wi-Fi", 105, 80, { align: "center" });
  
    // ---- QR Code avec bordure ----
    pdf.setDrawColor("#3498db"); // Bordure bleue
    pdf.setLineWidth(1);
    pdf.roundedRect(45, 95, 120, 120, 10, 10, 'S'); // Rectangle arrondi autour du QR
    pdf.addImage(imageData, "PNG", 50, 100, 110, 110); // Réduit la taille du QR Code
  
    // ---- Style des infos Wi-Fi ----
    const infos = [
      { label: "Nom du réseau", value: ssid || "Non défini" },
      { label: "Mot de passe", value: password || "Aucun" },
    ];
  
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.setTextColor("#2c3e50"); // Texte en bleu foncé
    
    let y = 230;
    infos.forEach(info => {
      pdf.text(`${info.label} :`, 30, y);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor("#e74c3c"); // Valeur en rouge
      pdf.text(info.value, 90, y);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor("#2c3e50");
      y += 15;
    });
  
    // ---- Pied de page stylisé ----
    pdf.setDrawColor("#3498db");
    pdf.line(20, 285, 190, 285); // Ligne de séparation bleue
    pdf.setFontSize(10);
    pdf.setTextColor("#7f8c8d"); // Texte en gris
    pdf.text("Généré via l'application Wi-Fi QR", 105, 295, { align: "center" });
  
    pdf.save(`QRCode-WiFi-${ssid}.pdf`);
  };
  

  const shareQR = async () => {
    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas || !navigator.canShare) {
      alert("Le partage n'est pas supporté sur ce navigateur.");
      return;
    }

    canvas.toBlob(async (blob) => {
      const file = new File([blob], `QRCode-WiFi-${ssid}.png`, { type: "image/png" });
      try {
        await navigator.share({
          files: [file],
          title: "QR Code Wi-Fi",
          text: `Voici le QR Code du réseau Wi-Fi : ${ssid}`,
        });
      } catch (err) {
        console.error("Partage annulé ou erreur:", err);
      }
    });
  };

  return (
    <div className="App">
      <div className="form-container">
        <h2>Générateur de QR Code Wi-Fi</h2>
        <QRGenerator
          ssid={ssid}
          password={password}
          encryption={encryption}
          setSsid={setSsid}
          setPassword={setPassword}
          setEncryption={setEncryption}
          onGenerate={handleGenerate}
        />
        {showQR && (
          <div ref={qrRef} className="qr-code">
            <QRCodeCanvas value={getQRValue()} size={200} />
            <button onClick={downloadQR} style={{ marginTop: "15px" }}>
              Télécharger l'image
            </button>
            <button onClick={shareQR} style={{ marginTop: "10px" }}>
              Partager
            </button>
            <button onClick={downloadAsPDF} style={{ marginTop: "10px" }}>
              Télécharger en PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
