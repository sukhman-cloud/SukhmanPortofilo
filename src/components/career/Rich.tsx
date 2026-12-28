/**
 * The career content marks its key facts with **double asterisks** — the lines that are the
 * whole point of a page, like "the height limit is airline policy, not law".
 *
 * This turns those into real bold text. It splits the string and builds React elements, so
 * nothing is ever injected as HTML. Unmatched asterisks are simply left as written.
 */
export default function Rich({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <p className={className}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </p>
  );
}
