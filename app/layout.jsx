import "./globals.css";

export const metadata = {
  title: "Aarav Mehta - Product Designer",
  description: "A personal profile and portfolio landing page for a digital product designer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
