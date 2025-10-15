import { createHighlighter } from "shiki";
import { transformerNotationDiff } from "@shikijs/transformers";

// const theme = "dracula";
const theme = "rose-pine";

const highlighter = await createHighlighter({
  themes: [theme],
  langs: ["javascript"],
});

const code = highlighter.codeToHtml("const a = 1 // [!code --]", {
  lang: "javascript",
  theme,
  transformers: [transformerNotationDiff()],
});

console.log(code);
