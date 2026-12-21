import ReactMarkdown from 'react-markdown'

/**
 * Renders content markdown with the shared `.markdown` styles.
 * Raw HTML in the markdown is not rendered (react-markdown default), which keeps content safe.
 * Japanese text renders with Japanese fonts through the font stack, so the wrapper keeps the page language.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  )
}
