import React, { useEffect, useState } from "react";
import styled from "styled-components"; 
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";


const SectionTitle = styled.h2`
  font-size:1.5rem;
  text-align:center;
  margin: 2.5rem 0 1rem 0;
  color: var(--text);
`;

const icone = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [40, 40],
});

export default function MapaUsuario() {
  const [posicao, setPosicao] = useState(null);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => setPosicao([p.coords.latitude, p.coords.longitude]),
        (e) => setErro("Permissão negada ou erro ao obter localização.")
      );
    } else {
      setErro("Geolocalização não suportada neste navegador.");
    }
  }, []);

  if (erro) return <p style={{ color: "red" }}>{erro}</p>;
  if (!posicao) return <p>Carregando localização...</p>;

return (
  <>
    <SectionTitle id="mapa">Localização Atual</SectionTitle>
    <div style={{ height: "400px", margin: "2rem 0", borderRadius: "12px", overflow: "hidden" }}>
      <MapContainer center={posicao} zoom={15} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={posicao} icon={icone}>
          <Popup>Você está aqui 🌱</Popup>
        </Marker>
      </MapContainer>
    </div>
  </>
);

}
