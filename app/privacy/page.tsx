import { LegalPage } from "@/components/legal-page";
import legal from "@/content/tr/legal.json";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/privacy/", legal.privacy);

export default function Privacy() {
  return <LegalPage doc={legal.privacy} />;
}
