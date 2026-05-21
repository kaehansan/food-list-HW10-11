"use client";

// กำหนดโครงสร้าง Props ที่จะรับเข้ามา
interface FoodItemProps {
  name: string;
  onOrder: (foodName: string) => void;
}

export default function FoodItem({ name, onOrder }: FoodItemProps) {
  return (
    <li style={{ marginBottom: "10px", padding: "5px", border: "1px solid #ccc" }}>
      {name}
      <button 
        onClick={() => onOrder(name)} 
        style={{ marginLeft: "10px", cursor: "pointer" }}
      >
        สั่งอาหาร
      </button>
    </li>
  );
}