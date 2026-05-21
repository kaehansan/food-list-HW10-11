"use client";
import { useState } from "react";
import FoodItem from "../components/FoodItem";

export default function SplitComponentPage() {
  const [foods] = useState(["ข้าวหมูกรอบ", "ราดหน้าทะเล", "ต้มยำกุ้งน้ำข้น"]);
  const [lastOrder, setLastOrder] = useState<string>("");

  const handleOrder = (foodName: string) => {
    setLastOrder(foodName);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>2. รายการอาหาร (Split Component + Props + useState)</h2>
      
      {lastOrder && (
        <p style={{ color: "green" }}>รายการล่าสุดที่สั่ง: <strong>{lastOrder}</strong></p>
      )}

      <ul>
        {foods.map((food, index) => (
          <FoodItem 
            key={index} 
            name={food} 
            onOrder={handleOrder} 
          />
        ))}
      </ul>
    </div>
  );
}