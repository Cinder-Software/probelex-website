import Link from "next/link";
import { PageTransition } from "@/components/page-transition";
import { company, fillCompany, isFilled } from "@/lib/site";

type LegalBlock = string | { list: string[] } | { table: { head: string[]; rows: string[][] } };

export type LegalDoc = {
  title: string;
  description: string;
  heading: string;
  effectiveDate?: string;
  sections: { heading?: string; blocks: LegalBlock[] }[];
};

// Metindeki [etiket](/yol) ve doldurulmuş {email} bağlantıya dönüşür.
function LinkedText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\(\/[^)]*\)|\{email\})/).map((part, index) => {
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link)
      return (
        <Link key={index} href={link[2]} className="text-link text-red-pen">
          {link[1]}
        </Link>
      );
    if (part === "{email}" && isFilled(company.email))
      return (
        <a key={index} href={`mailto:${company.email}`} className="text-link text-red-pen">
          {company.email}
        </a>
      );
    return fillCompany(part);
  });
}

function Block({ block, label }: { block: LegalBlock; label: string }) {
  if (typeof block === "string") return (
      <p>
        <LinkedText text={block} />
      </p>
    );
  if ("list" in block)
    return (
      <ul className="list-disc space-y-2 pl-6 marker:text-lead">
        {block.list.map((item) => (
          <li key={item}>
            <LinkedText text={item} />
          </li>
        ))}
      </ul>
    );
  // Üçüncü sütun telefonda görünmeden kalmasın diye satırlar alt alta dizilir; blok düzen tablo anlamını sildiğinden roller açık yazılır.
  const stacked = block.table.head.length > 2;
  return (
    // Klavyeyle de kaydırılabilsin diye kutu odak alır.
    <div role="region" aria-label={label} tabIndex={0} className="slim-scrollbar overflow-x-auto">
      <table role="table" className={`w-full text-left wrap-break-word ${stacked ? "max-sm:block" : ""}`}>
        <thead role="rowgroup" className={stacked ? "max-sm:sr-only" : undefined}>
          <tr role="row" className="border-b border-content">
            {block.table.head.map((cell) => (
              <th key={cell} role="columnheader" scope="col" className="min-w-36 py-3 pr-6 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={stacked ? "max-sm:block" : undefined}>
          {block.table.rows.map(([name, ...cells]) => (
            <tr key={name} role="row" className={`border-b border-line align-top ${stacked ? "max-sm:block max-sm:py-3" : ""}`}>
              <th role="rowheader" scope="row" className={`py-3 pr-6 font-normal ${stacked ? "max-sm:block max-sm:font-semibold" : ""}`}>
                {name}
              </th>
              {cells.map((cell, index) => (
                <td key={cell} role="cell" className={`py-3 pr-6 ${stacked ? "max-sm:block" : ""}`}>
                  {stacked && (
                    <span aria-hidden="true" className="block text-small text-lead sm:hidden">
                      {block.table.head[index + 1]}
                    </span>
                  )}
                  <LinkedText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <PageTransition>
      <main id="content" className="shell flex-1 pb-20 pt-12 min-[860px]:pb-30 min-[860px]:pt-22">
        <h1 className="max-w-[16em] font-serif text-h1 font-semibold">{doc.heading}</h1>
        {doc.effectiveDate && <p className="mt-6 text-small text-lead">{doc.effectiveDate}</p>}
        <div className="mt-14 max-w-[44em] space-y-12 wrap-anywhere">
          {doc.sections.map(({ heading, blocks }, index) => (
            <section key={index} className="space-y-4">
              {heading && <h2 className="font-serif text-h3 font-semibold">{heading}</h2>}
              {blocks.map((block, index) => (
                <Block key={index} block={block} label={heading ?? doc.heading} />
              ))}
            </section>
          ))}
        </div>
      </main>
    </PageTransition>
  );
}
