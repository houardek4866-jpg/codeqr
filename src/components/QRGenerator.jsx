import React from "react";

const QRGenerator = ({ ssid, password, encryption, setSsid, setPassword, setEncryption, onGenerate }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Nom du réseau Wi-Fi (SSID)"
        value={ssid}
        onChange={(e) => setSsid(e.target.value)}
      />
      <input
        type="text"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <select
        value={encryption}
        onChange={(e) => setEncryption(e.target.value)}
      >
        <option value="WPA">WPA/WPA2</option>
        <option value="WEP">WEP</option>
        <option value="nopass">Sans mot de passe</option>
      </select>
      <button onClick={onGenerate}>Générer le QR Code</button>
    </div>
  );
};

export default QRGenerator;