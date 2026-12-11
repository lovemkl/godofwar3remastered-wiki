import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "About", "description": "Learn about this independent fan wiki, its purpose and editorial approach."};
import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>Independent reference for SpartanPort, the unofficial God of War III Remastered PC project. Sources, version checks and untested performance claims clearly separated.</p>
      <p>From the install walkthrough to the RPCS3 comparison, this wiki follows the port from release week so every player's first evening runs at full frame rate.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/about", locale) };
}
