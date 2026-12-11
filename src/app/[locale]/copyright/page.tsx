import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "Copyright", "description": "Find copyright ownership details and how to report a rights concern."};
import { LegalPage } from "@/components/legal-page";

export default function CopyrightPage() {
  return (
    <LegalPage title="Copyright">
      <p>God of War, God of War III Remastered and all related marks are property of Sony Interactive Entertainment. The unofficial PC port is a fan-made project not produced, licensed or endorsed by Sony or Santa Monica Studio.</p>
      <p>This wiki is a non-official fan implementation for educational and guide presentation purposes.</p>
      <p>If you own rights to content displayed here and have a concern, please contact the site operator for review.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/copyright", locale) };
}
