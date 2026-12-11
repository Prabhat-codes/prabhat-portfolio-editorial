import Gloss from "@/components/Gloss";
import { GLOSSARY } from "@/lib/glossary";

/** Wraps the first known term in a string with a footnote card. Server-safe. */
export function glossify(text: string) {
  const m = text.match(new RegExp(`\\b(${Object.keys(GLOSSARY).join("|")})\\b`));
  if (!m || m.index === undefined) return text;
  return (
    <>
      {text.slice(0, m.index)}
      <Gloss term={m[1]}>{m[1]}</Gloss>
      {text.slice(m.index + m[1].length)}
    </>
  );
}
