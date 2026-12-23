import Markdown from "react-markdown";

interface Props {
  content: string;
}

// Astro can't pass a string as React children, which is what Markdown needs.
function LegalText({ content }: Props) {
  return <Markdown>{content}</Markdown>;
}

export default LegalText;
