
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const montserrat = Montserrat({

  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
 
});

export const metadata: Metadata = {
  title: "GescorpGo",
  description: "Potencialize a gestão da sua obra com mobilidade",
  icons: {
    icon: '/favicon.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${montserrat.className} font-sans antialiased`}
      >
        <Toaster position="top-right" richColors />
        {children}
      </body>
    </html>
  );
}
