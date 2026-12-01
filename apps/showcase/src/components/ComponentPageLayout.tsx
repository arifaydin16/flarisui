import * as React from "react";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import { Badge, Button, Switch, Tabs } from "flaris-ui";
import { CodeBlock } from "./CodeBlock";

export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface ComponentExample {
  title: string;
  description?: string;
  align?: "center" | "start";
  supportsMotionToggle?: boolean;
  render: (options: { disableAnimation: boolean }) => React.ReactNode;
  code: string;
}

export interface ComponentPageDef {
  id: string;
  title: string;
  category?: string;
  isNew?: boolean;
  basePrimitive?: string;
  description: string;
  importStatement: string;
  examples: ComponentExample[];
  props: PropRow[];
}

interface ComponentPageLayoutProps {
  page: ComponentPageDef;
  prev?: { id: string; title: string; href: string };
  next?: { id: string; title: string; href: string };
  onNavigate: (id: string) => void;
}

function ExampleSection({ example }: { example: ComponentExample }) {
  const [disableAnim, setDisableAnim] = React.useState(false);

  return (
    <div className="sc-example-block">
      <div className="sc-example-head">
        <div>
          <h2 className="sc-example-title">{example.title}</h2>
          {example.description && (
            <p className="sc-example-desc">{example.description}</p>
          )}
        </div>
        {example.supportsMotionToggle && (
          <Switch
            size="sm"
            checked={disableAnim}
            onCheckedChange={setDisableAnim}
            label="disableAnimation"
          />
        )}
      </div>

      <Tabs.Root defaultValue="preview" variant="pill">
        <Tabs.List>
          <Tabs.Tab value="preview">Önizleme</Tabs.Tab>
          <Tabs.Tab value="code">Kod</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="preview">
          <div
            className="sc-preview-canvas"
            data-align={example.align ?? "center"}
          >
            {example.render({ disableAnimation: disableAnim })}
          </div>
        </Tabs.Panel>
        <Tabs.Panel value="code">
          <CodeBlock title="example.tsx" code={example.code} />
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  );
}

export function ComponentPageLayout({
  page,
  prev,
  next,
  onNavigate,
}: ComponentPageLayoutProps) {
  const [copiedImport, setCopiedImport] = React.useState(false);

  const handleCopyImport = async () => {
    try {
      await navigator.clipboard.writeText(page.importStatement);
      setCopiedImport(true);
      setTimeout(() => setCopiedImport(false), 1400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <article className="sc-main">
      <div className="sc-page-header">
        <div className="sc-breadcrumb">
          <span>{page.category ?? "Base"}</span>
          <span>/</span>
          <span>{page.title}</span>
        </div>

        <div className="sc-page-title-row">
          <h1 className="sc-page-title">{page.title}</h1>
          {page.isNew && <span className="sc-new-pill">NEW</span>}
          {page.basePrimitive && (
            <Badge variant="outline" size="sm">
              {page.basePrimitive}
            </Badge>
          )}
        </div>

        <p className="sc-page-desc">{page.description}</p>

        <div className="sc-import-bar">
          <code>{page.importStatement}</code>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyImport}
            leftIcon={copiedImport ? <Check size={13} /> : <Copy size={13} />}
          >
            {copiedImport ? "Kopyalandı" : "Import"}
          </Button>
        </div>
      </div>

      {page.examples.map((ex, idx) => (
        <ExampleSection key={`${page.id}-${idx}`} example={ex} />
      ))}

      {page.props.length > 0 && (
        <div className="sc-example-block">
          <h2 className="sc-example-title">API & Props</h2>
          <div className="sc-props-wrap">
            <table className="sc-props-table">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Tip</th>
                  <th>Varsayılan</th>
                  <th>Açıklama</th>
                </tr>
              </thead>
              <tbody>
                {page.props.map((row) => (
                  <tr key={row.name}>
                    <td>
                      <code className="sc-mono-chip">{row.name}</code>
                    </td>
                    <td>
                      <code className="sc-mono-chip">{row.type}</code>
                    </td>
                    <td>
                      {row.defaultValue ? (
                        <code className="sc-mono-chip">{row.defaultValue}</code>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(prev || next) && (
        <nav className="sc-pager" aria-label="Sayfa geçişleri">
          <div>
            {prev && (
              <a
                href={prev.href}
                className="sc-pager-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(prev.id);
                }}
              >
                <span className="sc-pager-hint">
                  <ArrowLeft size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />
                  Önceki
                </span>
                <span className="sc-pager-label">{prev.title}</span>
              </a>
            )}
          </div>
          <div>
            {next && (
              <a
                href={next.href}
                className="sc-pager-link"
                style={{ textAlign: "right" }}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(next.id);
                }}
              >
                <span className="sc-pager-hint">
                  Sonraki
                  <ArrowRight size={11} style={{ verticalAlign: "middle", marginLeft: 4 }} />
                </span>
                <span className="sc-pager-label">{next.title}</span>
              </a>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}
