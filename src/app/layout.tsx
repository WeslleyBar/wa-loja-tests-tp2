import type { Metadata } from "next";

// @ts-ignore
import "bootstrap/dist/css/bootstrap.min.css";

import BootstrapClient from "./components/BootstrapClient";
import Navbar from "./components/Navbar/Navbar";
import { FavoritesProvider } from "./State/FavoritesProvider";

export const metadata: Metadata = {
  title: "WB - Vitrine WA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <FavoritesProvider>
          <Navbar />
          {children}
          <BootstrapClient />
        </FavoritesProvider>
      </body>
    </html>
  );
}
