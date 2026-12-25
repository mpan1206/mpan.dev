import { CodeBlockContent, CodeBlockLine } from '@/components/ui/code-block'
import type { HighlightToken } from '@/lib/highlighter'

interface HighlightedCodeContentProps {
  code: string
  tokens: HighlightToken[][] | null
}

/**
 * Renders pre-tokenized code lines inside `CodeBlockContent` in React so
 * Astro does not stringify React elements across the `.astro`/`.tsx` boundary.
 */
export function HighlightedCodeContent({ code, tokens }: HighlightedCodeContentProps) {
  return (
    <CodeBlockContent>
      {tokens
        ? tokens.map((line, lineIndex) => (
            <CodeBlockLine key={lineIndex}>
              {line.map((token, tokenIndex) => (
                <span
                  key={tokenIndex}
                  style={token.style}
                  className="text-(--shiki-light) dark:text-(--shiki-dark)"
                >
                  {token.content}
                </span>
              ))}
            </CodeBlockLine>
          ))
        : code
            .split('\n')
            .map((line, lineIndex) => <CodeBlockLine key={lineIndex}>{line}</CodeBlockLine>)}
    </CodeBlockContent>
  )
}
