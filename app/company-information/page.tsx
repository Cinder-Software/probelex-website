import { LegalPage } from "@/components/legal-page";
import legal from "@/content/tr/legal.json";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/company-information/", legal.companyInformation);

export default function CompanyInformation() {
  return <LegalPage doc={legal.companyInformation} />;
}
