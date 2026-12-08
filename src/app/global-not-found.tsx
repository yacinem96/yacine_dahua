import "./globals.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/components/landing/images";
import { archivo } from "@/lib/fonts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Page introuvable | Yacine Dahua",
};

export default function GlobalNotFound() {
  return (
    <html lang="fr" dir="ltr" className={archivo.variable}>
      <body className="flex min-h-svh items-center justify-center px-6">
        <main className="flex max-w-md flex-col items-center gap-6 text-center">
          <Image src={images.logo} alt="Yacine Dahua" width={120} height={96} className="h-24 w-auto" />
          <div>
            <h1 className="font-title text-3xl">Page introuvable</h1>
            <p lang="ar" dir="rtl" className="mt-2 text-lg">
              الصفحة غير موجودة
            </p>
          </div>
          <p>Cette adresse ne mène à aucune page du site.</p>
          <div className="flex gap-3">
            <Link href="/" className="rounded-full bg-ink px-5 py-2.5 font-semibold text-white">
              Accueil
            </Link>
            <Link href="/ar" lang="ar" className="rounded-full border border-ink px-5 py-2.5 font-semibold text-ink">
              الرئيسية
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
