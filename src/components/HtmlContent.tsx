interface HtmlContentProps {
  html: string;
}

export function HtmlContent({ html }: HtmlContentProps) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
