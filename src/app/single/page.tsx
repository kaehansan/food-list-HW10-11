"use client";
import { useState } from "react";

export default function SingleComponentPage() {
  const [foods, setFoods] = useState([
    "ผัดกะเพราหมูสับไข่ดาว",
    "ข้าวผัดหมู",
    "สุกี้น้ำทะเล"
  ]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>1. รายการอาหาร (Single Component)</h2>
      <ul>
        {foods.map((food, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {food}
            <button 
              onClick={() => alert(`คุณสั่ง: ${food}`)} 
              style={{ marginLeft: "10px" }}
            >
              สั่งอาหาร
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}