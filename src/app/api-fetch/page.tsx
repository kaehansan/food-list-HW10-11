"use client";
import { useQuery } from "@tanstack/react-query";

export default function ApiFetchPage() {
  // เรียกใช้ useQuery ตามรูปแบบในสไลด์หน้า 49
  const { isPending, error, data } = useQuery({
    queryKey: ['categoryData'],
    queryFn: () =>
      fetch('https://api.codingthailand.com/api/category').then((res) =>
        res.json()
      ),
  });

  // จัดการสถานะ Loading ตามสไลด์
  if (isPending) return <div>กำลังโหลดข้อมูล...</div>;

  // จัดการสถานะ Error ตามสไลด์
  if (error) return <div>เกิดข้อผิดพลาด: {error.message}</div>;

  // เมื่อได้ data มาแล้ว ก็นำมาวนลูปแสดงผล
  return (
    <div style={{ padding: "20px" }}>
      <h2>3. ข้อมูลหมวดหมู่จาก API (ใช้ TanStack Query)</h2>
      <ul>
        {data?.map((item: any) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      
      {/* ถ้าอยากดูข้อมูลดิบแบบอาจารย์ในสไลด์หน้า 49 สามารถเปิดคอมเมนต์บรรทัดล่างนี้ได้ครับ */}
      {/* <p>{JSON.stringify(data)}</p> */}
    </div>
  );
}