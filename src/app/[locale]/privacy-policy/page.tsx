import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "Privacy Policy", "description": "Read how this fan wiki handles visitor information and external services."};
import { LegalPage } from "@/components/legal-page";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This fan wiki provides informational guides about the unofficial God of War 3 Remastered PC port. We do not request account credentials, passwords, or private payment information, and we host no game files or port files.</p>
      <p>Basic analytics, advertising, and hosting providers may process standard technical information such as device type, browser, approximate region, and visited pages.</p>
      <p><strong>Advertising cookies and identifiers.</strong> This site is supported by advertising. Third-party advertising partners — including Google (AdSense) and Adsterra — may set cookies or use similar identifiers (such as device or advertising IDs) to serve and measure ads, limit ad frequency, and detect invalid traffic. Google's use of advertising cookies enables it and its partners to serve ads based on your visits to this and other sites; you can opt out of personalized advertising in <a href="https://www.google.com/settings/ads" rel="nofollow noopener" target="_blank">Google Ads Settings</a>, and manage advertising identifiers in your device settings. Third-party vendors and ad networks may also serve ads on this site; you can visit <a href="https://www.aboutads.info" rel="nofollow noopener" target="_blank">www.aboutads.info</a> to opt out of many third-party vendors' use of cookies.</p>
      <p>External links may lead to YouTube, press coverage, or community tools. Those services are governed by their own privacy policies.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/privacy-policy", locale) };
}
