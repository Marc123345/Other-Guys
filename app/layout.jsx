import "./globals.css";

export const metadata = {
  title: "RoofCoat Leads for The Other Guys Construction",
  description: "Commercial roof restoration inquiries for The Other Guys Construction: pricing and expectations for western Illinois, southeast Iowa and northeast Missouri.",
  robots: { index: false, follow: false },
  icons: { icon: "/img/logo-icon.svg" },
};

export const viewport = { themeColor: "#09090B" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
