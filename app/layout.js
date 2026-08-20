import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Charan P | Portfolio",
  description: "MCA Scholar & Cloud AWS Developer showcasing projects, skills, and certifications.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-[#FFF9F6] text-[#1B1B38] selection:bg-[#F85E00] selection:text-white">
        
        {/* Soft Ambient Pastel Glows matching sample */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Top light pink/peach glow */}
          <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-[#FFEAE0] rounded-full blur-3xl opacity-70" />
          {/* Top-right soft lavender/purple glow */}
          <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[#F4E8FF] rounded-full blur-3xl opacity-60" />
          {/* Center warm glow */}
          <div className="absolute top-[45%] left-1/4 w-[600px] h-[600px] bg-[#FFF0E6] rounded-full blur-3xl opacity-50" />
          {/* Bottom subtle glow */}
          <div className="absolute -bottom-32 right-1/4 w-[500px] h-[500px] bg-[#EBF2FF] rounded-full blur-3xl opacity-50" />
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 flex flex-col flex-1">
          <Navbar />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
