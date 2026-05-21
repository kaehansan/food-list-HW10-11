"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function AppQueryProvider({ children }: { children: React.ReactNode }) {
  // สร้าง QueryClient ไว้ใน useState เพื่อให้ทำงานกับ Next.js App Router ได้อย่างถูกต้อง
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}