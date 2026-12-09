import "./globals.css";
import { MotionRoot } from "../components/motion";

export const metadata = {
  title: "Kishor M | Software Developer",
  description: "Selected web development projects by Kishor M: Space Mission Control Center, CRM Tickets, and ShopSphere.",
  icons: { icon: "/mark.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><MotionRoot>{children}</MotionRoot></body>
    </html>
  );
}
