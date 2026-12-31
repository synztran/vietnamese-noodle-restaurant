import type { Metadata } from "next";
import CustomerHeader from "@/components/CustomerHeader";
import CustomerMenuView from "@/components/CustomerMenuView";

export const metadata: Metadata = {
  title: "Thực Đơn | Hủ Tiếu Ngọc Mai",
  description:
    "Xem thực đơn hủ tiếu, bánh canh, mì bột, sủi cảo tại Hủ Tiếu Ngọc Mai, Bến Tre.",
};

export default function MenuPage() {
  return (
    <div className="min-h-screen obsidian-bg text-ivory font-readable">
      <CustomerHeader />
      <main style={{ paddingTop: "calc(68px + env(safe-area-inset-top, 0px))" }}>
        <CustomerMenuView />
      </main>
    </div>
  );
}
