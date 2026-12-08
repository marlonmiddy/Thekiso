import { Geist, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-editorial", weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });

export const metadata = {
  title: "Thekiso Mokhele — Photographer & Image-maker",
  description: "A visual practice shaped by people, culture, and the beauty of the in-between. Selected work by Thekiso Mokhele.",
  metadataBase: new URL("https://thekisomokhele.com"),
  openGraph: { title: "Thekiso Mokhele — Photographer & Image-maker", description: "Images that hold a feeling.", type: "website" },
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#11100f", colorScheme: "dark" };

export default function RootLayout({ children }) {
  return <html lang="en" className={`${geist.variable} ${cormorant.variable}`}><body>{children}</body></html>;
}
