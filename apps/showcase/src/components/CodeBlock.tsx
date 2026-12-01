import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "flaris-ui";

interface CodeBlockProps {
  title?: string;
  code: string;
}

export function CodeBlock({ title = "tsx", code }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="sc-code-wrap">
      <div className="sc-code-header">
        <span>{title}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          leftIcon={copied ? <Check size={13} /> : <Copy size={13} />}
        >
          {copied ? "Kopyalandı" : "Kopyala"}
        </Button>
      </div>
      <pre className="sc-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}
