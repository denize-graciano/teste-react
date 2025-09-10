import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  GeoJSON,
  Tooltip,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import styles from "./Home.module.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

function Home() {
  const piracicabaCentro = [-22.7153697, -47.6218322];
  const ShoppingPosicao = [-22.704041423274486, -47.649872785500754];
  const shoppingGeoJSON = {
    type: "Feature",
    properties: {},
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [-47.6513, -22.705],
          [-47.6513, -22.703],
          [-47.6483, -22.703],
          [-47.6483, -22.705],
          [-47.6513, -22.705],
        ],
      ],
    },
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Mapa - Piracicaba</h1>

      <MapContainer center={piracicabaCentro} zoom={12}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a
href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        <Marker position={ShoppingPosicao}>
          <Popup>
            <b>Shopping Piracicaba</b>
            <br />
            Este é o principal shopping da cidade.
          </Popup>
          <Tooltip>Shopping Piracicaba</Tooltip>
        </Marker>

        <GeoJSON data={shoppingGeoJSON} style={{ color: "blue" }} />
      </MapContainer>
    </div>
  );
}

export default Home;
