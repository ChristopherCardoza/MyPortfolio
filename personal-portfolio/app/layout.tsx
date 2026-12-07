import type { Metadata, Viewport } from "next";

import { basePath } from "@/base-path";
import "@/index.css";

const title = "Chris Cardoza — Full-Stack Developer";
const description =
  "Chris Cardoza is a full-stack developer and CS student in Montreal, open to Summer 2027 internships. Projects in C#/.NET, React/Next.js, and SQL.";
const url = "https://christophercardoza.github.io/MyPortfolio/";
const image = "https://christophercardoza.github.io/MyPortfolio/og-image.jpg";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(url),
  icons: {
    icon: `${basePath}/favicon.svg`,
  },
  openGraph: {
    type: "website",
    title,
    description:
      "Montreal full-stack developer and CS student. React, TypeScript, and .NET projects including World Cup Predictor, Autodidact, and GameVault.",
    url,
    images: [
      {
        url: image,
        type: "image/jpeg",
        width: 1280,
        height: 670,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Montreal full-stack developer and CS student. React, TypeScript, and .NET projects including World Cup Predictor, Autodidact, and GameVault.",
    images: [image],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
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
