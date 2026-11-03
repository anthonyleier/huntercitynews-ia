import "./globals.css";

export const metadata = {
  title: "Anthony, Josi e Kaguya",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
