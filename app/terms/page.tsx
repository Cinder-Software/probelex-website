import { LegalPage } from "@/components/legal-page";
import legal from "@/content/tr/legal.json";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/terms/", legal.terms);

export default function Terms() {
  return <LegalPage doc={legal.terms} />;
}
