import type { LessonContent, LessonCard } from "@/lib/lesson-types";
import { paragraphs } from "@/lib/copy";

/**
 * A lesson's cards, set as a letter that reads as one piece:
 * the opening story flows straight after the salutation (no heading), the
 * teaching follows, a principle is set apart, voices are quoted with who
 * said them, and the goals and words to know close the letter as
 * "What to carry away". Quiz and reflection cards are not shown here (the
 * examination sits below the letter).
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
  /** Show only the first N cards of the letter (the public sample). */
  limit?: number;
}) {
  const shown = content.cards.filter((c) => c.type !== "quiz" && c.type !== "reflection");
  const closing = shown.filter((c) => c.type === "objectives" || c.type === "vocabulary");
  const body = shown.filter((c) => c.type !== "objectives" && c.type !== "vocabulary").slice(0, limit ?? 99);
  /* Printed notes sit beside every other section; the mentor's note beside the third. */
  const mentorAt = mentorNote ? (body.length > 2 ? 2 : -1) : -1;
  const marginFor = (i: number) => {
    const out: React.ReactNode[] = [];
    const printed = i % 2 === 0 ? printedNotes[i / 2] : undefined;
    if (printed) out.push(<p key={`p${i}`} className="mnote printed"><span className="who">In the margin</span>{printed}</p>);
    if (i === mentorAt && mentorNote) out.push(<p key={`m${i}`} className="mnote mentor hand"><span className="who">{mentorNote.who}</span>{mentorNote.body}</p>);
    return out;
  };
  const objectives = closing.find((c) => c.type === "objectives");
  const vocab = closing.find((c) => c.type === "vocabulary");
  return (
    <div className="body">
      {salutation ? <p className="salute">{salutation}</p> : null}
      {intro ? paragraphs(intro).map((p, i) => <p key={`i${i}`}>{p}</p>) : null}
      {body.map((card, i) => <Section key={i} card={card} first={i === 0 && !intro} margin={marginFor(i)} />)}
      {mentorNote && mentorAt === -1 ? <p className="mnote mentor hand"><span className="who">{mentorNote.who}</span>{mentorNote.body}</p> : null}
      {limit === undefined && (objectives || vocab) ? (
        <section className="lclose" aria-label="What to carry away">
          {objectives && objectives.type === "objectives" && objectives.items.length ? (
            <>
              <h2 className="lsec">What to carry away</h2>
              <ul className="lobj">{objectives.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
            </>
          ) : null}
          {vocab && vocab.type === "vocabulary" && vocab.terms.length ? (
            <>
              <h2 className="lsec lsec--small">Words to know</h2>
              <dl className="lvocab">{vocab.terms.map((t) => <div key={t.name}><dt>{t.name}</dt><dd>{t.definition}</dd></div>)}</dl>
            </>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

function Section({ card, margin, first }: { card: LessonCard; margin: React.ReactNode[]; first: boolean }) {
  switch (card.type) {
    case "hook":
      /* The opening story: no heading, it simply begins. */
      return (<>
        {margin}
        {paragraphs(card.body).map((p, i) => <p key={i} className={i === 0 && first ? "lead" : undefined}>{p}</p>)}
      </>);
    case "teaching":
    case "deeper":
      return (<>
        <h2 className="lsec">{card.title}</h2>{margin}
        {paragraphs(card.body).map((p, i) => <p key={i}>{p}</p>)}
      </>);
    case "principle":
      return (<>
        <p className="lprinciple"><span className="typed">The principle</span>{card.text}</p>{margin}
      </>);
    case "quote":
      return (<>
        {card.title && !/masters speak/i.test(card.title) ? <p className="typed lvoice">{card.title}</p> : null}
        {/* A paraphrase is never dressed in quotation marks. */}
        <blockquote>{/paraphrase/i.test(card.source) ? card.quote : <>“{card.quote}”</>}<cite>{card.source}</cite></blockquote>{margin}
        {paragraphs(card.context).map((p, i) => <p key={i}>{p}</p>)}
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
