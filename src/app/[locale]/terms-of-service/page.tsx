import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "Terms of Service", "description": "Read the terms for using this independent fan wiki and its information."};
import { LegalPage } from "@/components/legal-page";

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service">
      <p>This site is an independent fan-made guide hub. Content is provided for informational and entertainment purposes only.</p>
      <p>Port availability, sources and technical details change as the project evolves. Always verify with the port's official community channels for the latest, and follow Sony's terms for any content you own.</p>
      <p>By using this site, you agree not to misuse it, attempt unauthorized access, or present this fan wiki as an official game property. Players are responsible for complying with the terms of the software and services they use.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/terms-of-service", locale) };
}
