import type { Metadata, Viewport } from "next";
import { Noto_Serif, Be_Vietnam_Pro } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import PwaRegister from "@/components/PwaRegister";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hủ Tiếu Ngọc Mai — Bến Tre Từ Năm 2013",
  description: "Hủ Tiếu Ngọc Mai — Hương vị gia truyền người Hoa tại Bến Tre từ năm 2013.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Ngọc Mai",
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0f2e24",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      data-theme="heritage"
      className={`${notoSerif.variable} ${beVietnamPro.variable}`}
    >
      <body>
        <PwaRegister />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
