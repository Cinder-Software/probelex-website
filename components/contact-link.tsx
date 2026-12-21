import { company, isFilled } from "@/lib/site";

export function ContactLink({ field, className }: { field: "email" | "phone"; className: string }) {
  const value = company[field];
  if (!isFilled(value)) return value;
  return (
    <a href={field === "email" ? `mailto:${value}` : `tel:${value.replace(/[^\d+]/g, "")}`} className={className}>
      {value}
    </a>
  );
}
