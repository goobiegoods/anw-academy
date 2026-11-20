import { cn } from "@/lib/utils";

export type LedgerColumn<Row> = {
  key: string;
  header: string;
  /** Render the cell. */
  cell: (row: Row) => React.ReactNode;
  /** Typeset the cell in Pinyon Script, like a signed name. */
  script?: boolean;
  /** Use copper ink for this column (entry numbers). */
  accent?: boolean;
  className?: string;
};

/**
 * The Public Ledger / Register of Graduates: a typed table on paper with a
 * Garamond caption over a double rule and dashed row rules.
 */
export default function LedgerTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  empty,
  tone = "paper",
  className,
  minWidth = 560,
}: {
  caption?: React.ReactNode;
  columns: LedgerColumn<Row>[];
  rows: Row[];
  rowKey: (row: Row, index: number) => string;
  empty?: React.ReactNode;
  tone?: "paper" | "night";
  className?: string;
  minWidth?: number;
}) {
  const paper = tone === "paper";
  return (
    <div
      className={cn(
        "overflow-x-auto border",
        paper
          ? "anw-paper border-parchment-rule shadow-[0_16px_40px_rgba(18,32,24,0.1)]"
          : "border-gold/30 bg-night-raised text-parchment",
        className,
      )}
    >
      <table className="w-full border-collapse font-mono text-[13px]" style={{ minWidth }}>
        {caption && (
          <caption
            className={cn(
              "border-b-[3px] border-double px-[22px] py-[18px] text-left font-display text-[22px]",
              paper ? "border-ink text-ink" : "border-gold/60 text-parchment",
            )}
            style={{ captionSide: "top" }}
          >
            {caption}
          </caption>
        )}
        <thead>
          <tr className={cn("text-left tracking-[0.1em]", paper ? "text-sepia" : "text-parchment/65")}>
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                className={cn(
                  "border-b px-[22px] py-3.5 font-medium uppercase",
                  paper ? "border-parchment-rule" : "border-gold/25",
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && empty ? (
            <tr>
              <td colSpan={columns.length} className="px-[22px] py-6">
                {empty}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={rowKey(row, i)}>
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={cn(
                      "px-[22px] py-4 align-baseline",
                      i < rows.length - 1 &&
                        (paper ? "border-b border-dashed border-parchment-rule" : "border-b border-dashed border-gold/20"),
                      c.script && "font-script text-[24px] leading-none",
                      c.accent && (paper ? "text-copper-deep" : "text-gold"),
                      c.className,
                    )}
                  >
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
