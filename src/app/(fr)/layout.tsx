import "../globals.css";
import { DirectionProvider } from "@/components/ui/direction";
import { archivo } from "@/lib/fonts";
import { buildMetadata, viewport as baseViewport } from "@/lib/metadata";

export const metadata = buildMetadata("fr");
export const viewport = baseViewport;

export default function FrenchRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr" className={archivo.variable}>
      <body>
        <DirectionProvider direction="ltr">{children}</DirectionProvider>
      </body>
    </html>
  );
}
