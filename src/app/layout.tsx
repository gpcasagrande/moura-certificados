import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

// Fontes de títulos e da marca, as mesmas do Moura One.
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-space-grotesk", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "Moura Certificados",
  description: "Ferramenta interna para criação e geração de certificados em massa",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e1b3d" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`h-full ${spaceGrotesk.variable} ${jakarta.variable}`}>
      <body className="h-full min-h-full">
        {children}
        <Toaster position="bottom-right" richColors closeButton toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />
      </body>
    </html>
  );
}
