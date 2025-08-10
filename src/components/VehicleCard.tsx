import React from "react";
import { Vehicle } from "../types/Vehicle";

interface Props {
  vehicle: Vehicle;
}

const VehicleCard: React.FC<Props> = ({ vehicle }) => (
  <div
  className="vehicleCard"
    style={{
      background: "#fff",
      borderRadius: "20px",
      overflow: "hidden",
      width: "100%",
      maxWidth: 340,
      minWidth: 260,
      display: "flex",
      flexDirection: "column",
      border: "1px solid #ececec",
      boxShadow: "0 2px 12px rgba(162,128,137,0.08)",
      transition: "box-shadow 0.2s",
    }}
  >
    <div style={{ width: "100%", aspectRatio: "16/9", background: "#f7f7f7" }}>
      <img
        src={vehicle.image}
        alt={`${vehicle.make} ${vehicle.model}`}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
        }}
      />
    </div>
    <div style={{ padding: "1rem", flex: 1 }}>
      <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 4, color: "#A28089" }}>
        {vehicle.year} &bull; {vehicle.make} {vehicle.model}
      </div>
      <div style={{ color: "#555", fontSize: 15, marginBottom: 8 }}>
        {vehicle.trim} &bull; {vehicle.mileage.toLocaleString()} miles &bull; {vehicle.color}
      </div>
      <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 8, color: "#A28089" }}>
        ${vehicle.price.toLocaleString()}/mo
      </div>
      <div style={{ color: "#888", fontSize: 14 }}>
        Get it by Aug 9
      </div>
    </div>
  </div>
);

export default VehicleCard;