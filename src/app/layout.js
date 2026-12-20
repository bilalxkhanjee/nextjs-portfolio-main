import SmoothScroll from "./components/SmoothScroll";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

export const metadata = {
  title: "Muhammad Bilal — UI/UX Designer & Developer",
  description:
    "Portfolio of Muhammad Bilal, UI/UX designer and developer from Karachi and founder of Zynter Soft. Websites, mobile apps and product design.",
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
