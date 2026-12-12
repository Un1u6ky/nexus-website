import MarkdownIt from "markdown-it";
import type { Language } from "../data/site";

const markdown = new MarkdownIt({ html: false, linkify: false });
markdown.validateLink = (url) => /^https?:\/\//i.test(url);
markdown.renderer.rules.image = (tokens, index) =>
  markdown.utils.escapeHtml(tokens[index].content);
markdown.core.ruler.push("section-heading-levels", (state) => {
  for (const token of state.tokens) {
    if (token.type === "heading_open" || token.type === "heading_close") {
      token.tag = `h${Math.min(6, Number(token.tag.slice(1)) + 2)}`;
    }
  }
});

export function renderNotes(notes: string, lang: Language) {
  const marker = /^#{1,4}\s+(Русский|English)\s*$/gim;
  const languages = [...notes.matchAll(marker)];
  const index = languages.findIndex(
    (match) =>
      match[1].toLowerCase() === (lang === "ru" ? "русский" : "english"),
  );
  const text =
    index < 0
      ? notes.trim()
      : notes
          .slice(
            languages[index].index + languages[index][0].length,
            languages[index + 1]?.index,
          )
          .trim();
  return markdown.render(text);
}
