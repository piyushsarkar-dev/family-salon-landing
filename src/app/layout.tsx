import { archivo, dmMono, instrumentSerif, inter } from "@/lib/fonts";
import type { ReactNode } from "react";
import "./globals.css";

type RootLayoutProps = {
  children: ReactNode;
};

const RootLayout = ({ children }: Readonly<RootLayoutProps>) => {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSerif.variable} ${inter.variable} ${dmMono.variable} antialiased`}
      suppressHydrationWarning>
      <body className="bg-[#0F141E] text-[#F1EEE8]">{children}</body>
    </html>
  );
};

export default RootLayout;
