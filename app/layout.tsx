import "./globals.css";
import Header from "./Header";

export const metadata = {
  title: "tggff_off TV | Chaîne YouTube",
  description: "Hub officiel de la chaîne YouTube tggff_off : vidéos, communauté et nouveautés.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="h-full">
      <body className="h-full overflow-hidden bg-slate-950 text-white">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
