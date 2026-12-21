import { LegalPage } from "@/components/legal-page";
import legal from "@/content/tr/legal.json";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/cookies/", legal.cookies);

export default function Cookies() {
  return <LegalPage doc={legal.cookies} />;
}
