import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anvi Electricals",
  description: "Electricals Shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className=" bg-gradient-to-b from-[#1a1a1a] to-[#1c1c1c] text-white ">
        {children}
      </body>
    </html>
  );
}
