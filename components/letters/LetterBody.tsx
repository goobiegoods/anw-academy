import type { LessonContent, LessonCard } from "@/lib/lesson-types";
import { paragraphs } from "@/lib/copy";

/**
 * A lesson's cards, set as a letter. Printed margin notes sit beside the
 * paragraphs they belong to; the mentor's notes slot in through `margin`.
 * Quiz and reflection cards are not shown here (the examination sits below).
 */
export default function LetterBody({
  content,
  intro,
  salutation,
  printedNotes = [],
  mentorNote,
  limit,
}: {
  content: LessonContent;
  intro?: string | null;
  salutation?: string;
  printedNotes?: string[];
  mentorNote?: { who: string; body: string } | null;
  /** Show only the first N cards (the public sample). */
  limit?: number;
}) {
  const cards = content.cards.filter((c) => c.type !== "quiz" && c.type !== "reflection").slice(0, limit ?? 99);
  /* Printed notes sit beside every other section; the mentor's note beside the third. */
  const mentorAt = mentorNote ? (cards.length > 2 ? 2 : -1) : -1;
  const marginFor = (i: number) => {
    const out: React.ReactNode[] = [];
    const printed = i % 2 === 0 ? printedNotes[i / 2] : undefined;
    if (printed) out.push(<p key={`p${i}`} className="mnote printed"><span className="who">In the margin</span>{printed}</p>);
    if (i === mentorAt && mentorNote) out.push(<p key={`m${i}`} className="mnote mentor hand"><span className="who">{mentorNote.who}</span>{mentorNote.body}</p>);
    return out;
  };
  return (
    <div className="body">
      {salutation ? <p className="salute">{salutation}</p> : null}
      {intro ? paragraphs(intro).map((p, i) => <p key={`i${i}`}>{p}</p>) : null}
      {cards.map((card, i) => <Section key={i} card={card} margin={marginFor(i)} />)}
      {mentorNote && mentorAt === -1 ? <p className="mnote mentor hand"><span className="who">{mentorNote.who}</span>{mentorNote.body}</p> : null}
    </div>
  );
}

function Section({ card, margin }: { card: LessonCard; margin: React.ReactNode[] }) {
  switch (card.type) {
    case "objectives":
      return (<>
        <h2 className="lsec">In this letter</h2>{margin}
        <ul className="lobj">{card.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
      </>);
    case "hook":
      return (<>
        <h2 className="lsec">{card.title}</h2>{margin}
        {card.subtitle ? <p className="lsub">{card.subtitle}</p> : null}
        {paragraphs(card.body).map((p, i) => <p key={i}>{p}</p>)}
      </>);
    case "teaching":
    case "deeper":
      return (<>
        <h2 className="lsec">{card.title}</h2>{margin}
        {paragraphs(card.body).map((p, i) => <p key={i}>{p}</p>)}
      </>);
    case "quote":
      return (<>
        <blockquote>“{card.quote}”<cite>{card.source}</cite></blockquote>{margin}
        {paragraphs(card.context).map((p, i) => <p key={i}>{p}</p>)}
      </>);
    case "vocabulary":
      return (<>
        <h2 className="lsec">Words to know</h2>{margin}
        <dl className="lvocab">{card.terms.map((t) => <div key={t.name}><dt>{t.name}</dt><dd>{t.definition}</dd></div>)}</dl>
      </>);
    case "clinical":
      return (<>
        <div className="task"><h2>A CASE TO THINK ABOUT</h2><p>{card.scenario}</p></div>{margin}
        {paragraphs(card.body).map((p, i) => <p key={i}>{p}</p>)}
      </>);
    default:
      return null;
  }
}
