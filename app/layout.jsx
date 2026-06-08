import "../styles/globals.css";

export const metadata = {
  title: "Studio Legale — One Page prova",
  description: "Homepage moderna con animazioni e carosello",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
