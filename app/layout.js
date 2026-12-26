import "./globals.css";

export const metadata = {
  title: "NEXORA – AI Super Universe",
  description:
    "One public platform for games, AI tools, website and software builders, a software directory and a developer zone. Open it and do your own work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
