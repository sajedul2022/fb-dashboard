import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Facebook",
  description: "Facebook clone built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
        <meta name="theme-color" content="#000000" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.14.0/css/all.min.css"
        />
      </head>
      <body className="bg-[#f0f2f5] dark:bg-[#18191A] min-h-screen w-full text-base md:text-[16px]">
        {children}
      </body>
    </html>
  );
}
