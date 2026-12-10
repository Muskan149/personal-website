import { bio, highlights, type HighlightId } from "@/content/about";

type BioProps = {
  pinnedId: HighlightId | null;
  onHover: (id: HighlightId | null) => void;
  onTogglePin: (id: HighlightId) => void;
};

export default function Bio({
  pinnedId,
  onHover,
  onTogglePin,
}: BioProps) {
  return (
    <div className="space-y-6 font-serif text-[15px] leading-6.5 text-brown-deep md:text-base md:leading-7">
      {bio.map((segments, i) => (
        <p key={i}>
          {segments.map((segment) => {
            if (!segment.highlight) {
              return segment.underline ? (
                <span
                  key={segment.text}
                  className="underline decoration-brown/50 underline-offset-4"
                >
                  {segment.text}
                </span>
              ) : (
                <span key={segment.text}>{segment.text}</span>
              );
            }

            const id = segment.highlight;
            const isPinned = pinnedId === id;

            return (
              <span
                key={segment.text}
                tabIndex={0}
                role="button"
                aria-pressed={isPinned}
                onMouseEnter={() => onHover(id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(id)}
                onBlur={() => onHover(null)}
                onClick={() => onTogglePin(id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onTogglePin(id);
                  }
                }}
                style={{
                  backgroundColor: highlights[id].color,
                }}
                className="box-decoration-clone cursor-pointer rounded px-1 transition-shadow outline-none focus-visible:ring-2 focus-visible:ring-brown/40"
              >
                {segment.text}
              </span>
            );
          })}
        </p>
      ))}
    </div>
  );
}
