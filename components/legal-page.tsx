import { fillCompany } from "@/lib/site";

type LegalBlock = string | { list: string[] } | { table: { head: string[]; rows: string[][] } };

export type LegalDoc = {
  title: string;
  description: string;
  heading: string;
  effectiveDate?: string;
  sections: { heading?: string; blocks: LegalBlock[] }[];
};

function Block({ block, label }: { block: LegalBlock; label: string }) {
  if (typeof block === "string") return <p>{fillCompany(block)}</p>;
  if ("list" in block)
    return (
      <ul className="list-disc space-y-2 pl-6 marker:text-lead">
        {block.list.map((item) => (
          <li key={item}>{fillCompany(item)}</li>
        ))}
      </ul>
    );
  return (
    // Klavyeyle de kaydırılabilsin diye kutu odak alır.
    <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto">
      <table className="w-full text-left wrap-break-word">
        <thead>
          <tr className="border-b border-ink">
            {block.table.head.map((cell) => (
              <th key={cell} scope="col" className="min-w-36 py-3 pr-6 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-line align-top">
              <th scope="row" className="py-3 pr-6 font-normal">
                {name}
              </th>
              {cells.map((cell) => (
                <td key={cell} className="py-3 pr-6">
                  {fillCompany(cell)}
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
  );
}
