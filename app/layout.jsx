import "./globals.css";
import { Instrument_Sans } from "next/font/google";

const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-instrument", display: "swap" });

export const metadata = {
  title: "RoofCoat Leads for The Other Guys Construction",
  description: "Commercial roof restoration inquiries for The Other Guys Construction: pricing and expectations for western Illinois, southeast Iowa and northeast Missouri.",
  robots: { index: false, follow: false },
  icons: { icon: "/img/logo-icon.svg" },
};

export const viewport = { themeColor: "#050505" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={instrument.variable}>
      <body>{children}</body>
    </html>
  );
}
