import { Eyebrow } from "@/components/anw";

/** The head of a study page: typed eyebrow, Garamond title with an italic turn, a quiet lede. */
export default function StudyHeader({
  eyebrow,
  title,
  accent,
  lede,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-5 border-b border-gold/15 pb-7">
      <div className="max-w-3xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="m-0 mt-2.5 font-display text-[clamp(34px,4vw,48px)] font-normal leading-[1.05] text-parchment">
          {title}
          {accent && (
            <>
              {" "}
              <em className="italic text-gold">{accent}</em>
            </>
          )}
        </h1>
        {lede && <p className="m-0 mt-3 text-[16px] leading-[1.6] text-parchment/75">{lede}</p>}
      </div>
      {children}
    </header>
  );
}
