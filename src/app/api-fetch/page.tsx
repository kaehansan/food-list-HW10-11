"use client";
import { useState, useEffect } from "react";

// กำหนดโครงสร้างข้อมูลตามที่ API น่าจะส่งมา (ปกติ API นี้จะส่งกลับมาเป็น Array)
interface Category {
  id: number;
  name: string;
}

export default function ApiFetchPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://api.codingthailand.com/api/category");
        const data = await response.json();
        // ลอง log ดูโครงสร้างได้ ถ้า error ให้เช็คว่า data ถูกหุ้มด้วย key อื่นหรือไม่
        setCategories(data); 
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // [] หมายถึงให้ดึงข้อมูลแค่ครั้งเดียวตอนโหลดหน้าจอ

  return (
    <div style={{ padding: "20px" }}>
      <h2>3. ข้อมูลจาก API (CodingThailand)</h2>
      {loading ? (
        <p>กำลังโหลดข้อมูล...</p>
      ) : (
        <ul>
          {categories.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}