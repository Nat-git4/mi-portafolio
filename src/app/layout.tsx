import "./globals.css";
import type {Metadata} from "next";

import { Urbanist } from "next/font/google";

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import React from "react";
import Navbar from "../../components/navbar";
import Header from "../../components/header";

const urbanist = Urbanist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Portafolio-N😁",
  description: "Portafolio de Natalia",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode;

}>) {
  return (
    <html lang="en">
      <body className={urbanist.className}>
        <Navbar />
        <Header />
        {children}</body>
    </html>
  );
}
