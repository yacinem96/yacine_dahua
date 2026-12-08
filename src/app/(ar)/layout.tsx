import "../globals.css";
import { DirectionProvider } from "@/components/ui/direction";
import { archivoLatin, kufi } from "@/lib/fonts";
import { buildMetadata, viewport as baseViewport } from "@/lib/metadata";

export const metadata = buildMetadata("ar");
export const viewport = baseViewport;

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${archivoLatin.variable} ${kufi.variable}`}>
      <body>
        <DirectionProvider direction="rtl">{children}</DirectionProvider>
      </body>
    </html>
  );
}
