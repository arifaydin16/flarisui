import * as React from "react";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Card,
  Kbd,
  Meter,
  Progress,
  Separator,
  Skeleton,
  Tabs,
} from "flaris-ui";
import type { ComponentPageDef } from "../components/ComponentPageLayout";

function ButtonLoadingDemo({ disableAnimation }: { disableAnimation: boolean }) {
  const [loading, setLoading] = React.useState(false);
  return (
    <Button
      variant="outline"
      loading={loading}
      disableAnimation={disableAnimation}
      onClick={() => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1200);
      }}
    >
      {loading ? "Kaydediliyor..." : "Yükleme Durumunu Test Et"}
    </Button>
  );
}

function ProgressDemo({ disableAnimation }: { disableAnimation: boolean }) {
  const [value, setValue] = React.useState(54);
  return (
    <div className="sc-demo-col" style={{ maxWidth: 440, gap: 22 }}>
      <Progress
        label="Uploading Q3-report.pdf"
        description="12.4 MB, about 20 seconds left"
        value={value}
        showValue
        disableAnimation={disableAnimation}
      />
      <Progress
        label="Preparing export"
        value={null}
        disableAnimation={disableAnimation}
      />
      <div className="sc-demo-stage">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setValue((v) => (v >= 100 ? 18 : Math.min(100, v + 18)))}
        >
          İlerlemeyi Güncelle
        </Button>
      </div>
    </div>
  );
}

export const actionAndDisplayPages: ComponentPageDef[] = [
  {
    id: "accordion",
    title: "Accordion",
    isNew: true,
    basePrimitive: "@base-ui/react/accordion",
    description:
      "İçeriği katlanabilir başlıklar altında düzenleyen erişilebilir açılır-kapanır liste bileşeni.",
    importStatement: 'import { Accordion } from "flaris-ui";',
    examples: [
      {
        title: "Temel Kullanım",
        description: "Panel yüksekliği Base UI CSS değişkeni üzerinden yumuşakça açılır.",
        align: "start",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <Accordion.Root defaultValue={["q1"]} disableAnimation={disableAnimation}>
            <Accordion.Item value="q1">
              <Accordion.Trigger>FlarisUI hangi çatıları destekler?</Accordion.Trigger>
              <Accordion.Panel>
                React 18/19 (Vite, CRA) ve Next.js App Router / Pages Router ile kutudan çıktığı gibi çalışır.
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="q2">
              <Accordion.Trigger>Animasyonlar kapatılabilir mi?</Accordion.Trigger>
              <Accordion.Panel>
                Evet, hem global <code>FlarisProvider</code> hem de <code>disableAnimation</code> prop&apos;u ile kapatılabilir.
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="q3">
              <Accordion.Trigger>Tailwind CSS gerekli mi?</Accordion.Trigger>
              <Accordion.Panel>
                Hayır, tüm stiller <code>flaris-ui/styles.css</code> içinde bağımsız olarak sunulur.
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion.Root>
        ),
        code: `<Accordion.Root defaultValue={["q1"]}>
  <Accordion.Item value="q1">
    <Accordion.Trigger>FlarisUI hangi çatıları destekler?</Accordion.Trigger>
    <Accordion.Panel>React 18/19 ve Next.js App Router desteklenir.</Accordion.Panel>
  </Accordion.Item>
</Accordion.Root>`,
      },
    ],
    props: [
      { name: "defaultValue", type: "string[]", description: "Başlangıçta açık olan öğe anahtarları." },
      { name: "multiple", type: "boolean", defaultValue: "true", description: "Aynı anda birden fazla panelin açık kalmasına izin verir." },
      { name: "variant", type: '"outlined" | "plain"', defaultValue: '"outlined"', description: "Çerçeve görünümü." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Açılış/kapanış animasyonunu 0ms yapar." },
    ],
  },
  {
    id: "avatar",
    title: "Avatar",
    basePrimitive: "@base-ui/react/avatar",
    description: "Kullanıcı profil görseli, baş harf yedeği (fallback) ve çevrimiçi durum göstergesi.",
    importStatement: 'import { Avatar } from "flaris-ui";',
    examples: [
      {
        title: "Boyutlar ve Durum Rozeti",
        render: () => (
          <div className="sc-demo-stage">
            <Avatar alt="Arif Yılmaz" size="xs" />
            <Avatar alt="Arif Yılmaz" size="sm" status="online" />
            <Avatar alt="Deniz Kaya" size="md" status="away" />
            <Avatar alt="Selin Demir" size="lg" status="busy" />
            <Avatar alt="Flaris Team" size="xl" status="offline" />
          </div>
        ),
        code: `<Avatar alt="Arif Yılmaz" size="md" status="online" />
<Avatar src="/avatar.jpg" alt="Deniz Kaya" size="lg" />`,
      },
    ],
    props: [
      { name: "src", type: "string", description: "Görsel URL adresi." },
      { name: "alt", type: "string", description: "Erişilebilir isim ve otomatik baş harf kaynağı." },
      { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', defaultValue: '"md"', description: "Avatar boyutu." },
      { name: "status", type: '"online" | "busy" | "away" | "offline"', description: "Sağ alt durum noktası." },
    ],
  },
  {
    id: "badge",
    title: "Badge",
    description: "Durum etiketleri, sürüm göstergeleri ve kısa kategorik işaretler.",
    importStatement: 'import { Badge } from "flaris-ui";',
    examples: [
      {
        title: "Varyantlar ve Durum Noktası",
        render: () => (
          <div className="sc-demo-stage">
            <Badge variant="neutral">Taslak</Badge>
            <Badge variant="accent" dot>Yayında</Badge>
            <Badge variant="success" dot>Aktif</Badge>
            <Badge variant="warning">Beklemede</Badge>
            <Badge variant="danger">Hata</Badge>
            <Badge variant="outline">v0.1.0</Badge>
          </div>
        ),
        code: `<Badge variant="accent" dot>Yayında</Badge>
<Badge variant="success">Aktif</Badge>`,
      },
    ],
    props: [
      { name: "variant", type: '"neutral" | "accent" | "success" | "warning" | "danger" | "outline"', defaultValue: '"neutral"', description: "Görsel renk tonu." },
      { name: "size", type: '"sm" | "md"', defaultValue: '"md"', description: "Rozet boyutu." },
      { name: "dot", type: "boolean", defaultValue: "false", description: "Sol tarafa durum noktası ekler." },
    ],
  },
  {
    id: "button",
    title: "Button",
    basePrimitive: "@base-ui/react/button",
    description:
      "Beş farklı yüzey varyantı, yükleme durumu, ikon yuvaları ve kapatılabilir basma animasyonuyla temel eylem butonu.",
    importStatement: 'import { Button } from "flaris-ui";',
    examples: [
      {
        title: "Varyantlar",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <div className="sc-demo-stage">
            <Button variant="solid" disableAnimation={disableAnimation}>Solid</Button>
            <Button variant="soft" disableAnimation={disableAnimation}>Soft</Button>
            <Button variant="outline" disableAnimation={disableAnimation}>Outline</Button>
            <Button variant="ghost" disableAnimation={disableAnimation}>Ghost</Button>
            <Button variant="danger" leftIcon={<Trash2 size={15} />} disableAnimation={disableAnimation}>
              Sil
            </Button>
          </div>
        ),
        code: `<Button variant="solid">Solid</Button>
<Button variant="soft">Soft</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger" leftIcon={<Trash2 size={15} />}>Sil</Button>`,
      },
      {
        title: "Boyutlar ve Yükleme Durumu",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <div className="sc-demo-stage">
            <Button size="sm" leftIcon={<Plus size={14} />} disableAnimation={disableAnimation}>
              Küçük
            </Button>
            <Button size="md" disableAnimation={disableAnimation}>Orta</Button>
            <Button size="lg" rightIcon={<ArrowRight size={16} />} disableAnimation={disableAnimation}>
              Büyük
            </Button>
            <ButtonLoadingDemo disableAnimation={disableAnimation} />
          </div>
        ),
        code: `<Button size="sm" leftIcon={<Plus size={14} />}>Küçük</Button>
<Button size="lg" rightIcon={<ArrowRight size={16} />}>Büyük</Button>
<Button loading>Kaydediliyor...</Button>`,
      },
    ],
    props: [
      { name: "variant", type: '"solid" | "soft" | "outline" | "ghost" | "danger"', defaultValue: '"solid"', description: "Buton yüzey stili." },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Buton yüksekliği ve dolgu boyutu." },
      { name: "loading", type: "boolean", defaultValue: "false", description: "Spinner gösterir ve tıklamayı kilitler." },
      { name: "leftIcon / rightIcon", type: "ReactNode", description: "Etiket yanına ikon ekler." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Hover/basma geçişlerini kapatır." },
    ],
  },
  {
    id: "card",
    title: "Card",
    description: "Başlık, içerik ve alt eylem alanlarından oluşan modüler yüzey kapsayıcısı.",
    importStatement: 'import { Card } from "flaris-ui";',
    examples: [
      {
        title: "Kart Varyantları",
        align: "start",
        render: () => (
          <div className="sc-grid-2" style={{ width: "100%" }}>
            <Card variant="elevated">
              <Card.Header>
                <Card.Title>Elevated Kart</Card.Title>
                <Card.Description>Hafif gölge ve ince sınır çizgisiyle öne çıkar.</Card.Description>
              </Card.Header>
              <Card.Content>
                İçerik alanı burada yer alır ve tutarlı boşluk ritmini korur.
              </Card.Content>
              <Card.Footer>
                <Button size="sm">İncele</Button>
              </Card.Footer>
            </Card>
            <Card variant="subtle" interactive>
              <Card.Header>
                <Card.Title>Subtle İnteraktif Kart</Card.Title>
                <Card.Description>İkincil gruplamalar ve ayar panelleri için sade zemin.</Card.Description>
              </Card.Header>
              <Card.Content>
                Üzerine gelindiğinde kenarlık vurgusu güçlenir.
              </Card.Content>
            </Card>
          </div>
        ),
        code: `<Card variant="elevated">
  <Card.Header>
    <Card.Title>Elevated Kart</Card.Title>
    <Card.Description>Açıklama metni</Card.Description>
  </Card.Header>
  <Card.Content>İçerik</Card.Content>
  <Card.Footer><Button size="sm">İncele</Button></Card.Footer>
</Card>`,
      },
    ],
    props: [
      { name: "variant", type: '"elevated" | "outlined" | "subtle"', defaultValue: '"elevated"', description: "Kart yüzey stili." },
      { name: "interactive", type: "boolean", defaultValue: "false", description: "Hover durumunda sınır ve gölge vurgusu ekler." },
    ],
  },
  {
    id: "kbd",
    title: "Kbd",
    description: "Klavye kısayollarını tutarlı monospace tipografiyle gösteren küçük tuş etiketi.",
    importStatement: 'import { Kbd } from "flaris-ui";',
    examples: [
      {
        title: "Kısayol Kombinasyonları",
        render: () => (
          <div className="sc-demo-stage">
            <div style={{ display: "inline-flex", gap: 4 }}>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </div>
            <div style={{ display: "inline-flex", gap: 4 }}>
              <Kbd>Ctrl</Kbd>
              <Kbd>Shift</Kbd>
              <Kbd>P</Kbd>
            </div>
            <Kbd>Esc</Kbd>
          </div>
        ),
        code: `<Kbd>⌘</Kbd> <Kbd>K</Kbd>`,
      },
    ],
    props: [{ name: "children", type: "ReactNode", description: "Tuş etiketi içeriği." }],
  },
  {
    id: "meter",
    title: "Meter",
    isNew: true,
    basePrimitive: "@base-ui/react/meter",
    description: "Kota, disk veya bellek gibi belirli bir aralıktaki ölçüm değerini gösterir.",
    importStatement: 'import { Meter } from "flaris-ui";',
    examples: [
      {
        title: "Renk Tonları",
        align: "start",
        render: () => (
          <div className="sc-demo-col" style={{ maxWidth: 420 }}>
            <Meter label="API Kotası" value={38} tone="accent" />
            <Meter label="Önbellek Sağlığı" value={88} tone="success" />
            <Meter label="Bellek Kullanımı" value={76} tone="warning" />
            <Meter label="Disk Doluluğu" value={94} tone="danger" />
          </div>
        ),
        code: `<Meter label="Bellek Kullanımı" value={76} tone="warning" />`,
      },
    ],
    props: [
      { name: "value", type: "number", description: "Mevcut ölçüm değeri." },
      { name: "tone", type: '"accent" | "success" | "warning" | "danger"', defaultValue: '"accent"', description: "Ölçüm çubuğu rengi." },
      { name: "showValue", type: "boolean", defaultValue: "true", description: "Değer etiketini gösterir." },
    ],
  },
  {
    id: "progress",
    title: "Progress",
    basePrimitive: "@base-ui/react/progress",
    description: "Devam eden bir işlemin tamamlanma yüzdesini animasyonlu şekilde gösterir.",
    importStatement: 'import { Progress } from "flaris-ui";',
    examples: [
      {
        title: "Dinamik İlerleme",
        align: "start",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <ProgressDemo disableAnimation={disableAnimation} />
        ),
        code: `<Progress
  label="Uploading Q3-report.pdf"
  description="12.4 MB, about 20 seconds left"
  value={54}
  showValue
/>
<Progress label="Preparing export" value={null} />`,
      },
    ],
    props: [
      { name: "value", type: "number | null", description: "0-100 arası yüzde; null/undefined verildiğinde belirsiz (preparing) modu çalışır." },
      { name: "description", type: "ReactNode", description: "Çubuk altında yardımcı alt bilgi metni." },
      { name: "size", type: '"sm" | "md"', defaultValue: '"md"', description: "Çubuk yüksekliği." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Genişlik ve tarama animasyonunu kapatır." },
    ],
  },
  {
    id: "separator",
    title: "Separator",
    basePrimitive: "@base-ui/react/separator",
    description: "İçerik grupları arasında yatay veya dikey ince ayırıcı çizgi.",
    importStatement: 'import { Separator } from "flaris-ui";',
    examples: [
      {
        title: "Yatay ve Dikey Ayırıcı",
        align: "start",
        render: () => (
          <div className="sc-demo-col" style={{ maxWidth: 420 }}>
            <div style={{ fontSize: 14, fontWeight: 550 }}>FlarisUI Tasarım Sistemi</div>
            <Separator />
            <div style={{ display: "flex", alignItems: "center", gap: 14, height: 22, fontSize: 13.5 }}>
              <span>React</span>
              <Separator orientation="vertical" />
              <span>Next.js</span>
              <Separator orientation="vertical" />
              <span>Base UI</span>
            </div>
          </div>
        ),
        code: `<Separator />
<Separator orientation="vertical" />`,
      },
    ],
    props: [
      { name: "orientation", type: '"horizontal" | "vertical"', defaultValue: '"horizontal"', description: "Ayırıcı yönü." },
    ],
  },
  {
    id: "skeleton",
    title: "Skeleton",
    description: "İçerik yüklenirken kullanılan, animasyon kapatıldığında sabit dolguya dönen yer tutucu.",
    importStatement: 'import { Skeleton } from "flaris-ui";',
    examples: [
      {
        title: "Profil ve Liste Yer Tutucusu",
        align: "start",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <div style={{ display: "flex", alignItems: "center", gap: 14, width: "100%", maxWidth: 380 }}>
            <Skeleton circle disableAnimation={disableAnimation} style={{ width: 44, height: 44, flexShrink: 0 }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
              <Skeleton disableAnimation={disableAnimation} style={{ height: 13, width: "70%" }} />
              <Skeleton disableAnimation={disableAnimation} style={{ height: 11, width: "45%" }} />
            </div>
          </div>
        ),
        code: `<Skeleton circle style={{ width: 44, height: 44 }} />
<Skeleton style={{ height: 13, width: "70%" }} />`,
      },
    ],
    props: [
      { name: "circle", type: "boolean", defaultValue: "false", description: "Tam yuvarlak şekil uygular." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Shimmer dalga animasyonunu durdurur." },
    ],
  },
  {
    id: "tabs",
    title: "Tabs",
    isNew: true,
    basePrimitive: "@base-ui/react/tabs",
    description: "Kayan aktif göstergeye sahip Underline ve Pill görünümlü sekme bileşeni.",
    importStatement: 'import { Tabs } from "flaris-ui";',
    examples: [
      {
        title: "Underline & Pill Varyantları",
        align: "start",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <div className="sc-demo-col" style={{ maxWidth: 520 }}>
            <Tabs.Root defaultValue="design" variant="underline" disableAnimation={disableAnimation}>
              <Tabs.List>
                <Tabs.Tab value="design">Tasarım</Tabs.Tab>
                <Tabs.Tab value="tokens">Tokenlar</Tabs.Tab>
                <Tabs.Tab value="a11y">Erişilebilirlik</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="design">Sade yüzeyler ve net tipografi hiyerarşisi.</Tabs.Panel>
              <Tabs.Panel value="tokens">CSS Custom Properties üzerinden tema özelleştirme.</Tabs.Panel>
              <Tabs.Panel value="a11y">Base UI ile tam klavye ve ARIA desteği.</Tabs.Panel>
            </Tabs.Root>

            <Tabs.Root defaultValue="react" variant="pill" disableAnimation={disableAnimation}>
              <Tabs.List>
                <Tabs.Tab value="react">React.js</Tabs.Tab>
                <Tabs.Tab value="next">Next.js</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="react">Vite ve SPA uygulamaları için sıfır yapılandırma.</Tabs.Panel>
              <Tabs.Panel value="next">App Router &quot;use client&quot; uyumlu paketleme.</Tabs.Panel>
            </Tabs.Root>
          </div>
        ),
        code: `<Tabs.Root defaultValue="design" variant="underline">
  <Tabs.List>
    <Tabs.Tab value="design">Tasarım</Tabs.Tab>
    <Tabs.Tab value="tokens">Tokenlar</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="design">İçerik</Tabs.Panel>
  <Tabs.Panel value="tokens">Token detayları</Tabs.Panel>
</Tabs.Root>`,
      },
    ],
    props: [
      { name: "variant", type: '"underline" | "pill"', defaultValue: '"underline"', description: "Sekme çubuğu görünümü." },
      { name: "defaultValue / value", type: "string", description: "Aktif sekme anahtarı." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Gösterge kayma animasyonunu kapatır." },
    ],
  },
];
