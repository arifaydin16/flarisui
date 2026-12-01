import * as React from "react";
import { ShieldCheck, Sparkles, ZapOff } from "lucide-react";
import {
  Accordion,
  Badge,
  Button,
  Card,
  Dialog,
  Switch,
  Tabs,
  useFlaris,
} from "flaris-ui";
import { CodeBlock } from "../components/CodeBlock";

const reactSnippet = `import { FlarisProvider, Button } from "flaris-ui";
import "flaris-ui/styles.css";

export function App() {
  return (
    <FlarisProvider theme="light" accent="cobalt" motion="system">
      <Button variant="solid">Başlat</Button>
    </FlarisProvider>
  );
}`;

const nextSnippet = `// app/layout.tsx (Next.js App Router - Server Component)
import "flaris-ui/styles.css";
import { FlarisProvider, ToastProvider } from "flaris-ui";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <FlarisProvider theme="system" motion="system">
          <ToastProvider>{children}</ToastProvider>
        </FlarisProvider>
      </body>
    </html>
  );
}`;

export function OverviewPage({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <article className="sc-main">
      <div className="sc-page-header">
        <div className="sc-demo-stage">
          <Badge variant="accent" dot>
            v0.1.0 · @base-ui/react 1.9
          </Badge>
          <Badge variant="outline">React 18 / 19</Badge>
          <Badge variant="outline">Next.js App Router</Badge>
        </div>

        <h1 className="sc-page-title">
          Sade, şık ve kontrol edilebilir React UI kiti.
        </h1>

        <p className="sc-page-desc">
          FlarisUI; erişilebilirliği Base UI altyapısına emanet eder, yüzeye yalnızca
          gereken kadar detay ve amaçlı hareket ekler. Soldaki bileşen ağacından her
          bileşeni kendi özel sayfasında önizleme, kod ve API tablosu ile inceleyebilirsiniz.
        </p>

        <div className="sc-demo-stage" style={{ paddingTop: 6 }}>
          <Button variant="solid" onClick={() => onNavigate("button")}>
            Bileşenlere Geç (Button)
          </Button>
          <Button variant="outline" onClick={() => onNavigate("motion")}>
            Animasyon Sistemini İncele
          </Button>
        </div>
      </div>

      <div className="sc-example-block">
        <div>
          <h2 className="sc-example-title">React.js & Next.js Kurulumu</h2>
          <p className="sc-example-desc">
            İstemci bileşenleri <code>&quot;use client&quot;</code> direktifiyle paketlenir;
            CSS dosyaları Next.js <code>app/layout.tsx</code> içinde doğrudan içe
            aktarılabilir.
          </p>
        </div>

        <Tabs.Root defaultValue="next" variant="pill">
          <Tabs.List>
            <Tabs.Tab value="next">Next.js (App Router)</Tabs.Tab>
            <Tabs.Tab value="react">React (Vite / SPA)</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="next">
            <CodeBlock title="app/layout.tsx" code={nextSnippet} />
          </Tabs.Panel>
          <Tabs.Panel value="react">
            <CodeBlock title="src/App.tsx" code={reactSnippet} />
          </Tabs.Panel>
        </Tabs.Root>
      </div>

      <div className="sc-grid-2">
        <Card variant="outlined">
          <Card.Header>
            <Card.Title>25 Temel Bileşen</Card.Title>
            <Card.Description>
              Accordion, Dialog, Drawer, Select, Menu, Tabs, Toast ve form kontrolleri
              dahil tam Base UI kapsama alanı.
            </Card.Description>
          </Card.Header>
          <Card.Footer>
            <Button size="sm" variant="soft" onClick={() => onNavigate("accordion")}>
              Accordion Sayfasını Aç
            </Button>
          </Card.Footer>
        </Card>

        <Card variant="outlined">
          <Card.Header>
            <Card.Title>Tek Tıkla Hareket Kontrolü</Card.Title>
            <Card.Description>
              Tüm animasyonlar global <code>FlarisProvider</code> veya bileşen bazlı{" "}
              <code>disableAnimation</code> ile anında kapatılabilir.
            </Card.Description>
          </Card.Header>
          <Card.Footer>
            <Button size="sm" variant="soft" onClick={() => onNavigate("motion")}>
              Motion Detayları
            </Button>
          </Card.Footer>
        </Card>
      </div>
    </article>
  );
}

export function MotionPage() {
  const { resolvedMotion, setMotion } = useFlaris();
  const [localDisable, setLocalDisable] = React.useState(false);

  return (
    <article className="sc-main">
      <div className="sc-page-header">
        <div className="sc-breadcrumb">
          <span>Başlangıç</span>
          <span>/</span>
          <span>Animasyon Sistemi</span>
        </div>
        <h1 className="sc-page-title">Amaçlı ve Kapatılabilir Animasyonlar</h1>
        <p className="sc-page-desc">
          FlarisUI hareketi yalnızca yönlendirme ve geri bildirim gereken yerlerde kullanır.
          <code>prefers-reduced-motion</code> tercihini izler; istenirse global veya tekil
          bileşen düzeyinde <code>0ms</code> olarak kapatılabilir.
        </p>
      </div>

      <div className="sc-motion-banner">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {resolvedMotion === "none" ? <ZapOff size={18} /> : <Sparkles size={18} />}
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>
              Aktif Global Hareket Modu: <code className="sc-mono-chip">{resolvedMotion}</code>
            </div>
            <div style={{ fontSize: 13, color: "var(--fl-fg-muted)" }}>
              Dialog, Drawer, Accordion, Switch, Tabs ve Toast geçişleri bu ayara uyar.
            </div>
          </div>
        </div>
        <div className="sc-demo-stage">
          <Button
            size="sm"
            variant={resolvedMotion === "full" ? "solid" : "outline"}
            onClick={() => setMotion("full")}
          >
            Tam
          </Button>
          <Button
            size="sm"
            variant={resolvedMotion === "reduced" ? "solid" : "outline"}
            onClick={() => setMotion("reduced")}
          >
            Azaltılmış
          </Button>
          <Button
            size="sm"
            variant={resolvedMotion === "none" ? "solid" : "outline"}
            onClick={() => setMotion("none")}
          >
            Kapalı
          </Button>
        </div>
      </div>

      <div className="sc-grid-2">
        <Card variant="outlined">
          <Card.Header>
            <Card.Title>Bileşen Bazlı Kontrol</Card.Title>
            <Card.Description>
              Global mod açık olsa bile tek bir bileşende animasyonu kapatabilirsiniz.
            </Card.Description>
          </Card.Header>
          <Card.Content className="sc-demo-col">
            <Switch
              checked={localDisable}
              onCheckedChange={setLocalDisable}
              label="Bu alanda animasyonu kapat"
            />
            <Accordion.Root disableAnimation={localDisable}>
              <Accordion.Item value="m1">
                <Accordion.Trigger>Portal katmanları da etkilenir mi?</Accordion.Trigger>
                <Accordion.Panel>
                  Evet. <code>useFlarisMotion()</code> Portal altındaki Dialog, Drawer ve
                  Select kutularına da <code>data-flaris-animated=&quot;false&quot;</code>{" "}
                  iletir.
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion.Root>
            <div className="sc-demo-stage">
              <Dialog.Root>
                <Dialog.Trigger
                  render={
                    <Button variant="soft" disableAnimation={localDisable}>
                      Dialog Aç
                    </Button>
                  }
                />
                <Dialog.Content size="sm" disableAnimation={localDisable}>
                  <Dialog.Header>
                    <Dialog.Title>Katman Hareket Testi</Dialog.Title>
                    <Dialog.Description>
                      {localDisable
                        ? "Bu dialog disableAnimation={true} ile 0ms açıldı."
                        : "Bu dialog aktif animasyonla açıldı."}
                    </Dialog.Description>
                  </Dialog.Header>
                  <Dialog.Footer>
                    <Dialog.Close render={<Button>Kapat</Button>} />
                  </Dialog.Footer>
                </Dialog.Content>
              </Dialog.Root>
              <Badge variant={localDisable ? "warning" : "success"} dot>
                <ShieldCheck size={12} />
                {localDisable ? "0ms Statik" : "Animasyon Açık"}
              </Badge>
            </div>
          </Card.Content>
        </Card>

        <CodeBlock
          title="motion-usage.tsx"
          code={`// 1) Tüm uygulamada kapatma
<FlarisProvider disableAnimations>
  <App />
</FlarisProvider>

// 2) Kademeli kontrol
<FlarisProvider motion="reduced">
  <App />
</FlarisProvider>

// 3) Tekil bileşende kapatma
<Dialog.Content disableAnimation>...</Dialog.Content>
<Accordion.Root disableAnimation>...</Accordion.Root>
<Button disableAnimation>Kaydet</Button>`}
        />
      </div>
    </article>
  );
}
