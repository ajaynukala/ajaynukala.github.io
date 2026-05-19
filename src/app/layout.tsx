import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AJAY NUKALA | Software Engineer & HealthTech Specialist",
  description: "Portfolio of Ajay Nukala - Software Engineer & Global HealthTech Specialist specializing in scalable backend systems, cloud-native engineering, and healthcare technology.",
  keywords: ["Software Engineer", "HealthTech", "Backend", "Java", "Spring Boot", "AWS", "Kubernetes"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-[#03030a] text-white min-h-screen flex flex-col antialiased selection:bg-neon-purple selection:text-white`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}
