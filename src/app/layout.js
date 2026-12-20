import SmoothScroll from "./components/SmoothScroll";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://bilalxkhanjee.vercel.app"),
  title: "Muhammad Bilal — UI/UX Designer & Developer",
  description:
    "Portfolio of Muhammad Bilal, UI/UX designer and developer from Karachi and founder of Zynter Soft. Websites, mobile apps, AI automations and product design.",
  openGraph: {
    title: "Muhammad Bilal — UI/UX Designer & Developer",
    description: "Websites, mobile apps and AI automations for businesses in every industry.",
    url: "/",
    siteName: "Muhammad Bilal",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  themeColor: "#00807B",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
