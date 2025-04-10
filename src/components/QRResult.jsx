import React, { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import jsPDF from 'jspdf';

const QRResult = ({ ssid, qrValue, password, encryption }) => {
  const qrRef = useRef(null);

  const handleDownload = () => {
    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas) return;
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = `QRCode-WiFi-${ssid || "réseau"}.png`;
    link.click();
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
    <div>
      <h3>QR Code for Wi-Fi Network</h3>
      <div ref={qrRef}>
        <QRCodeCanvas value={qrValue} size={200} />
      </div>
      <button onClick={handleDownload}>Download QR Code</button>
      <button onClick={shareQR}>Share QR Code</button>
      <button onClick={downloadAsPDF}>Download as PDF</button>
    </div>
  );
};

export default QRResult;
