import ScrollVelocity from "../react-bits/ScrollVelocity";

type Line = [mark: string, text: string];

/** The work log band (React Bits ScrollVelocity): two rows that speed up and skew as you scroll. */
export default function WorkLog({ lines }: { lines: Line[] }) {
  const half = Math.ceil(lines.length / 2);
  const row = (items: Line[]) => (
    <span className="inline-flex gap-10">
      {items.map(([mark, text]) => (
        <span key={text} className="whitespace-nowrap">
          <span className="opacity-60">{mark}</span> {text}
        </span>
      ))}
    </span>
  );

  return (
    <ScrollVelocity
      texts={[row(lines.slice(0, half)), row(lines.slice(half))]}
      velocity={38}
      numCopies={4}
      gap={40}
      fadeEdges
      skewWithVelocity={6}
      draggable
      parallaxClassName="py-1.5"
      scrollerClassName="!font-mono !text-[0.95rem] !font-medium !tracking-normal !leading-normal !drop-shadow-none"
    />
  );
}
