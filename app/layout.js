import "./globals.css";
import { Caprasimo, Mulish, Noto_Sans_Kannada } from "next/font/google";
import CartProvider from "@/components/Cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const disp = Caprasimo({ weight: "400", subsets: ["latin"], variable: "--f-disp" });
const body = Mulish({ subsets: ["latin"], variable: "--f-body" });
const kn = Noto_Sans_Kannada({ subsets: ["kannada"], weight: ["800"], variable: "--f-kn" });
export const metadata = { title: "Bannada Chittara | Handmade acrylic art", description: "Original acrylic paintings, prints, gifts and art kits, painted by hand in Karnataka." };
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body className={`${disp.variable} ${body.variable} ${kn.variable}`}>
      <CartProvider><Header /><main>{children}</main><Footer /></CartProvider>
    </body></html>
  );
}
