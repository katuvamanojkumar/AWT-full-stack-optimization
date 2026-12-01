import "./globals.css";

export const metadata = {
  title: "Full-Stack Application",
  description: "AWT Full-Stack Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
