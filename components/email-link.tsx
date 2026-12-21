import { company, isFilled } from "@/lib/site";

export function EmailLink({ className }: { className: string }) {
  if (!isFilled(company.email)) return company.email;
  return (
    <a href={`mailto:${company.email}`} className={className}>
      {company.email}
    </a>
  );
}
