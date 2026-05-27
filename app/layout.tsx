import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "strk20",
  description: "strk20: Privacy for all tokens. Make any ERC20 token private on Starknet",
  openGraph: {
    title: "strk20",
    description: "strk20: Privacy for all tokens. Make any ERC20 token private on Starknet",
    images: [{ url: "https://framerusercontent.com/images/iMI93yJiy2XFqDBgA8VNsUMvw44.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "strk20",
    description: "strk20: Privacy for all tokens. Make any ERC20 token private on Starknet",
    images: ["https://framerusercontent.com/images/iMI93yJiy2XFqDBgA8VNsUMvw44.jpg"],
  },
  icons: {
    icon: "/assets/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
