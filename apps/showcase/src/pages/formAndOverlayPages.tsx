import * as React from "react";
import { Bell, HelpCircle, LogOut, Mail, Search, Settings, User } from "lucide-react";
import {
  Button,
  Checkbox,
  CheckboxGroup,
  Dialog,
  Drawer,
  Field,
  Input,
  Menu,
  Popover,
  Radio,
  RadioGroup,
  Select,
  Slider,
  Switch,
  Textarea,
  Tooltip,
  useToast,
} from "flaris-ui";
import type { ComponentPageDef } from "../components/ComponentPageLayout";

function SelectDemo({ disableAnimation }: { disableAnimation: boolean }) {
  const [framework, setFramework] = React.useState<string | null>("next");
  return (
    <div style={{ width: "100%", maxWidth: 320 }}>
      <Field.Root>
        <Field.Label>Hedef Çatı</Field.Label>
        <Select.Root
          items={{
            next: "Next.js 15 (App Router)",
            vite: "React + Vite",
            remix: "React Router / Remix",
          }}
          value={framework}
          onValueChange={(val) => setFramework(val as string | null)}
        >
          <Select.Trigger placeholder="Bir framework seçin" />
          <Select.Content disableAnimation={disableAnimation}>
            <Select.Group>
              <Select.GroupLabel>React Ekosistemi</Select.GroupLabel>
              <Select.Item value="next">Next.js 15 (App Router)</Select.Item>
              <Select.Item value="vite">React + Vite</Select.Item>
              <Select.Item value="remix">React Router / Remix</Select.Item>
            </Select.Group>
          </Select.Content>
        </Select.Root>
      </Field.Root>
    </div>
  );
}

function SliderDemo({ disableAnimation }: { disableAnimation: boolean }) {
  const [value, setValue] = React.useState<number>(64);
  return (
    <div style={{ width: "100%", maxWidth: 380 }}>
      <Slider
        label="Yüzey Opaklığı"
        showValue
        value={value}
        disableAnimation={disableAnimation}
        onValueChange={(v) => setValue(Array.isArray(v) ? v[0] : v)}
        formatValue={(v) => `${v}%`}
      />
    </div>
  );
}

function MenuDemo({ disableAnimation }: { disableAnimation: boolean }) {
  const [compact, setCompact] = React.useState(false);
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button variant="outline">Menüyü Aç</Button>} />
      <Menu.Content disableAnimation={disableAnimation}>
        <Menu.Group>
          <Menu.GroupLabel>Hesap</Menu.GroupLabel>
          <Menu.Item icon={<User size={14} />} shortcut="⌘P">
            Profil
          </Menu.Item>
          <Menu.Item icon={<Settings size={14} />} shortcut="⌘,">
            Tercihler
          </Menu.Item>
        </Menu.Group>
        <Menu.Separator />
        <Menu.CheckboxItem checked={compact} onCheckedChange={setCompact}>
          Kompakt Görünüm
        </Menu.CheckboxItem>
        <Menu.Separator />
        <Menu.Item tone="danger" icon={<LogOut size={14} />}>
          Çıkış Yap
        </Menu.Item>
      </Menu.Content>
    </Menu.Root>
  );
}

function ToastDemo({ disableAnimation }: { disableAnimation: boolean }) {
  const toast = useToast();
  return (
    <div className="sc-demo-stage">
      <Button
        variant="solid"
        leftIcon={<Bell size={15} />}
        disableAnimation={disableAnimation}
        onClick={() =>
          toast.add({
            title: "Değişiklikler kaydedildi",
            description: "FlarisUI ayarlarınız başarıyla güncellendi.",
            type: "success",
          })
        }
      >
        Başarı Bildirimi
      </Button>
      <Button
        variant="outline"
        disableAnimation={disableAnimation}
        onClick={() =>
          toast.add({
            title: "Kota uyarısı",
            description: "Aylık API kullanımının %85 seviyesine ulaşıldı.",
            type: "warning",
          })
        }
      >
        Uyarı Bildirimi
      </Button>
      <Button
        variant="ghost"
        disableAnimation={disableAnimation}
        onClick={() =>
          toast.add({
            title: "Bağlantı hatası",
            description: "Sunucuya ulaşılamadı, lütfen tekrar deneyin.",
            type: "danger",
          })
        }
      >
        Hata Bildirimi
      </Button>
    </div>
  );
}

export const formAndOverlayPages: ComponentPageDef[] = [
  {
    id: "checkbox",
    title: "Checkbox",
    basePrimitive: "@base-ui/react/checkbox",
    description: "Tekli veya grup halinde çoklu seçim için belirsiz (indeterminate) durum destekli onay kutusu.",
    importStatement: 'import { Checkbox, CheckboxGroup } from "flaris-ui";',
    examples: [
      {
        title: "Checkbox & CheckboxGroup",
        align: "start",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <CheckboxGroup defaultValue={["tokens"]}>
            <Checkbox
              value="tokens"
              disableAnimation={disableAnimation}
              label="CSS tasarım token'larını dahil et"
              description="Tema ve vurgu renkleri CSS değişkenleriyle yönetilir."
            />
            <Checkbox
              value="ssr"
              disableAnimation={disableAnimation}
              label="Next.js SSR uyumluluğu"
            />
            <Checkbox
              value="indeterminate"
              indeterminate
              disableAnimation={disableAnimation}
              label="Kısmi seçim (Indeterminate)"
            />
          </CheckboxGroup>
        ),
        code: `<CheckboxGroup defaultValue={["tokens"]}>
  <Checkbox value="tokens" label="CSS token'larını dahil et" />
  <Checkbox value="ssr" label="Next.js SSR uyumluluğu" />
</CheckboxGroup>`,
      },
    ],
    props: [
      { name: "checked / defaultChecked", type: "boolean", description: "Seçili olma durumu." },
      { name: "indeterminate", type: "boolean", defaultValue: "false", description: "Kısmi seçim görünümü." },
      { name: "label / description", type: "ReactNode", description: "Sağ tarafta etiket ve açıklama satırı." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "İşaret ölçek animasyonunu kapatır." },
    ],
  },
  {
    id: "dialog",
    title: "Dialog",
    basePrimitive: "@base-ui/react/dialog",
    description: "Odak tuzağı, arka plan bulanıklığı ve kapatılabilir giriş/çıkış animasyonuna sahip modal pencere.",
    importStatement: 'import { Dialog } from "flaris-ui";',
    examples: [
      {
        title: "Onay Penceresi",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <Dialog.Root>
            <Dialog.Trigger render={<Button variant="solid">Dialog Aç</Button>} />
            <Dialog.Content disableAnimation={disableAnimation}>
              <Dialog.Header>
                <Dialog.Title>Çalışma Alanını Yayınla</Dialog.Title>
                <Dialog.Description>
                  Değişiklikler canlı ortama aktarılacak. İstediğiniz zaman geri alabilirsiniz.
                </Dialog.Description>
              </Dialog.Header>
              <Dialog.Footer>
                <Dialog.Close render={<Button variant="ghost">Vazgeç</Button>} />
                <Dialog.Close render={<Button variant="solid">Onayla</Button>} />
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Root>
        ),
        code: `<Dialog.Root>
  <Dialog.Trigger render={<Button>Dialog Aç</Button>} />
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Başlık</Dialog.Title>
      <Dialog.Description>Açıklama metni.</Dialog.Description>
    </Dialog.Header>
    <Dialog.Footer>
      <Dialog.Close render={<Button variant="ghost">Vazgeç</Button>} />
      <Dialog.Close render={<Button>Onayla</Button>} />
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>`,
      },
    ],
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Dialog maksimum genişliği." },
      { name: "showCloseButton", type: "boolean", defaultValue: "true", description: "Sağ üst kapatma ikonunu gösterir." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Açılış/kapanış geçişini kapatır." },
    ],
  },
  {
    id: "drawer",
    title: "Drawer",
    isNew: true,
    basePrimitive: "@base-ui/react/drawer",
    description: "Sağ, sol veya alt kenardan kayarak açılan ve kaydırma (swipe) ile kapatılabilen çekmece paneli.",
    importStatement: 'import { Drawer } from "flaris-ui";',
    examples: [
      {
        title: "Sağ Çekmece Paneli",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <Drawer.Root swipeDirection="right">
            <Drawer.Trigger render={<Button variant="outline">Drawer Aç</Button>} />
            <Drawer.Content side="right" disableAnimation={disableAnimation}>
              <Drawer.Header>
                <Drawer.Title>Hızlı Denetim Paneli</Drawer.Title>
                <Drawer.Description>
                  Ana sayfadan ayrılmadan detayları görüntüleyin veya düzenleyin.
                </Drawer.Description>
              </Drawer.Header>
              <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.6, color: "var(--fl-fg-secondary)" }}>
                Drawer, mobil ve masaüstünde yan paneller oluşturmak için Base UI Drawer altyapısını kullanır.
              </p>
              <Drawer.Footer>
                <Drawer.Close render={<Button variant="outline">Kapat</Button>} />
              </Drawer.Footer>
            </Drawer.Content>
          </Drawer.Root>
        ),
        code: `<Drawer.Root swipeDirection="right">
  <Drawer.Trigger render={<Button variant="outline">Drawer Aç</Button>} />
  <Drawer.Content side="right">
    <Drawer.Header>
      <Drawer.Title>Panel Başlığı</Drawer.Title>
    </Drawer.Header>
  </Drawer.Content>
</Drawer.Root>`,
      },
    ],
    props: [
      { name: "side", type: '"right" | "left" | "bottom"', defaultValue: '"right"', description: "Çekmecenin açılacağı kenar." },
      { name: "swipeDirection", type: '"right" | "left" | "down" | "up"', defaultValue: '"right"', description: "Kaydırarak kapatma yönü." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Kayma animasyonunu devre dışı bırakır." },
    ],
  },
  {
    id: "field",
    title: "Field",
    basePrimitive: "@base-ui/react/field",
    description: "Form kontrollerini etiket, yardımcı açıklama ve doğrulama hata mesajıyla erişilebilir biçimde bağlar.",
    importStatement: 'import { Field, Input } from "flaris-ui";',
    examples: [
      {
        title: "Etiket, Açıklama ve Hata Mesajı",
        align: "start",
        render: () => (
          <div className="sc-demo-col" style={{ maxWidth: 380 }}>
            <Field.Root>
              <Field.Label required>Proje Adı</Field.Label>
              <Input placeholder="flaris-web-app" />
              <Field.Description>Küçük harf ve tire kullanmanız önerilir.</Field.Description>
            </Field.Root>
          </div>
        ),
        code: `<Field.Root>
  <Field.Label required>Proje Adı</Field.Label>
  <Input placeholder="flaris-web-app" />
  <Field.Description>Küçük harf ve tire kullanmanız önerilir.</Field.Description>
</Field.Root>`,
      },
    ],
    props: [
      { name: "required (Label)", type: "boolean", defaultValue: "false", description: "Zorunlu alan yıldızı (*) gösterir." },
      { name: "invalid", type: "boolean", description: "Alan doğrulama hata durumunu işaretler." },
    ],
  },
  {
    id: "input",
    title: "Input",
    basePrimitive: "@base-ui/react/input",
    description:
      "Yumuşak dolgulu yüzey, üst başlık (label/info), alt ipucu metni ve odaklanınca beliren net vurgu kenarlığına sahip metin girişi.",
    importStatement: 'import { Input } from "flaris-ui";',
    examples: [
      {
        title: "Üst Etiket, İpuçları ve Dolgulu Tasarım",
        align: "start",
        render: () => (
          <div className="sc-demo-col" style={{ maxWidth: 380 }}>
            <Input
              label="Email"
              required
              info="Bildirimler bu adrese gönderilir."
              hint="This is a hint about this input."
              type="email"
              placeholder="Enter your email"
              leftAdornment={<Mail size={16} />}
              rightAdornment={<HelpCircle size={16} />}
            />
            <Input
              label="Hızlı Arama"
              size="sm"
              placeholder="Bileşen ara..."
              leftAdornment={<Search size={14} />}
            />
            <Input
              label="Alan Doğrulama"
              defaultValue="gecersiz-deger"
              error="Lütfen geçerli bir değer girin."
            />
          </div>
        ),
        code: `<Input
  label="Email"
  required
  info="Bildirimler bu adrese gönderilir."
  hint="This is a hint about this input."
  placeholder="Enter your email"
  leftAdornment={<Mail size={16} />}
  rightAdornment={<HelpCircle size={16} />}
/>`,
      },
    ],
    props: [
      { name: "label", type: "ReactNode", description: "Input üstünde başlık metni gösterir." },
      { name: "required", type: "boolean", defaultValue: "false", description: "Başlık yanında zorunlu (*) işareti gösterir." },
      { name: "info", type: "string", description: "Başlık yanında bilgi ikonu gösterir." },
      { name: "hint / error", type: "ReactNode", description: "Input altında ipucu veya hata metni gösterir." },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Giriş alanı yüksekliği." },
      { name: "leftAdornment / rightAdornment", type: "ReactNode", description: "İç kenar ikon veya rozet yuvası." },
    ],
  },
  {
    id: "menu",
    title: "Menu",
    basePrimitive: "@base-ui/react/menu",
    description: "Klavye yön tuşları, grup başlıkları, kısayollar ve onay öğeleri içeren açılır eylem menüsü.",
    importStatement: 'import { Menu } from "flaris-ui";',
    examples: [
      {
        title: "Gruplu Açılır Menü",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <MenuDemo disableAnimation={disableAnimation} />
        ),
        code: `<Menu.Root>
  <Menu.Trigger render={<Button variant="outline">Menüyü Aç</Button>} />
  <Menu.Content>
    <Menu.Item icon={<User size={14} />} shortcut="⌘P">Profil</Menu.Item>
    <Menu.Separator />
    <Menu.Item tone="danger">Çıkış Yap</Menu.Item>
  </Menu.Content>
</Menu.Root>`,
      },
    ],
    props: [
      { name: "tone (Menu.Item)", type: '"default" | "danger"', defaultValue: '"default"', description: "Yıkıcı eylemler için kırmızı vurgu." },
      { name: "shortcut (Menu.Item)", type: "ReactNode", description: "Sağ tarafta kısayol metni gösterir." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Açılma ölçek animasyonunu kapatır." },
    ],
  },
  {
    id: "popover",
    title: "Popover",
    basePrimitive: "@base-ui/react/popover",
    description: "Tetikleyici öğeye hizalanan hafif bağlamsal bilgi ve hızlı form katmanı.",
    importStatement: 'import { Popover } from "flaris-ui";',
    examples: [
      {
        title: "Bağlamsal Bilgi Kartı",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <Popover.Root>
            <Popover.Trigger render={<Button variant="outline">Popover Aç</Button>} />
            <Popover.Content disableAnimation={disableAnimation}>
              <Popover.Title>Hızlı Bilgilendirme</Popover.Title>
              <Popover.Description>
                Bu yüzey Portal üzerinden açılır ve FlarisProvider tema/animasyon ayarlarını devralır.
              </Popover.Description>
            </Popover.Content>
          </Popover.Root>
        ),
        code: `<Popover.Root>
  <Popover.Trigger render={<Button variant="outline">Popover Aç</Button>} />
  <Popover.Content>
    <Popover.Title>Başlık</Popover.Title>
    <Popover.Description>Bağlamsal içerik.</Popover.Description>
  </Popover.Content>
</Popover.Root>`,
      },
    ],
    props: [
      { name: "side", type: '"top" | "bottom" | "left" | "right"', defaultValue: '"bottom"', description: "Yerleşim yönü." },
      { name: "sideOffset", type: "number", defaultValue: "8", description: "Tetikleyici ile mesafe (px)." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Giriş/çıkış animasyonunu kapatır." },
    ],
  },
  {
    id: "radio-group",
    title: "Radio Group",
    basePrimitive: "@base-ui/react/radio-group",
    description: "Birbirini dışlayan seçenekler kümesi için erişilebilir radyo düğmesi grubu.",
    importStatement: 'import { RadioGroup, Radio } from "flaris-ui";',
    examples: [
      {
        title: "Plan Seçimi",
        align: "start",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <RadioGroup defaultValue="pro">
            <Radio
              value="starter"
              disableAnimation={disableAnimation}
              label="Starter"
              description="Bireysel projeler ve açık kaynak çalışmalar için."
            />
            <Radio
              value="pro"
              disableAnimation={disableAnimation}
              label="Pro — Next.js & Ekip"
              description="SSR kurulumu ve özel tema presetleriyle tam paket."
            />
          </RadioGroup>
        ),
        code: `<RadioGroup defaultValue="pro">
  <Radio value="starter" label="Starter" />
  <Radio value="pro" label="Pro — Next.js & Ekip" />
</RadioGroup>`,
      },
    ],
    props: [
      { name: "value / defaultValue", type: "string", description: "Seçili radyo değeri." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "İç nokta ölçek animasyonunu kapatır." },
    ],
  },
  {
    id: "select",
    title: "Select",
    basePrimitive: "@base-ui/react/select",
    description: "Gruplama, klavye arama ve etiket eşleme (`items`) destekli özel seçim kutusu.",
    importStatement: 'import { Select } from "flaris-ui";',
    examples: [
      {
        title: "Gruplu Seçim Listesi",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <SelectDemo disableAnimation={disableAnimation} />
        ),
        code: `<Select.Root
  items={{ next: "Next.js 15 (App Router)", vite: "React + Vite" }}
  defaultValue="next"
>
  <Select.Trigger placeholder="Bir framework seçin" />
  <Select.Content>
    <Select.Item value="next">Next.js 15 (App Router)</Select.Item>
    <Select.Item value="vite">React + Vite</Select.Item>
  </Select.Content>
</Select.Root>`,
      },
    ],
    props: [
      { name: "items", type: "Record<string, ReactNode>", description: "Kapalı tetikleyicide ham değer yerine okunabilir etiketi gösterir." },
      { name: "size (Trigger)", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Tetikleyici yüksekliği." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Açılır liste animasyonunu kapatır." },
    ],
  },
  {
    id: "slider",
    title: "Slider",
    basePrimitive: "@base-ui/react/slider",
    description: "Tekli veya aralık (range) değer seçimi için pürüzsüz kaydırıcı kontrolü.",
    importStatement: 'import { Slider } from "flaris-ui";',
    examples: [
      {
        title: "Değer Göstergeli Kaydırıcı",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <SliderDemo disableAnimation={disableAnimation} />
        ),
        code: `<Slider label="Yüzey Opaklığı" showValue defaultValue={64} formatValue={(v) => \`\${v}%\`} />`,
      },
    ],
    props: [
      { name: "value / defaultValue", type: "number | number[]", description: "Tek değer veya [min, max] aralığı." },
      { name: "showValue", type: "boolean", defaultValue: "false", description: "Sağ üstte canlı değeri gösterir." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Thumb hover ölçeğini kapatır." },
    ],
  },
  {
    id: "switch",
    title: "Switch",
    basePrimitive: "@base-ui/react/switch",
    description: "Anlık aç/kapat ayarları için kayar düğme bileşeni.",
    importStatement: 'import { Switch } from "flaris-ui";',
    examples: [
      {
        title: "Boyutlar ve Açıklamalı Kullanım",
        align: "start",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <div className="sc-demo-col">
            <Switch
              defaultChecked
              size="md"
              disableAnimation={disableAnimation}
              label="Otomatik karanlık tema"
              description="İşletim sistemi tercihine göre temayı günceller."
            />
            <Switch
              size="sm"
              disableAnimation={disableAnimation}
              label="Kompakt mod (Küçük Switch)"
            />
          </div>
        ),
        code: `<Switch defaultChecked label="Otomatik karanlık tema" />
<Switch size="sm" label="Kompakt mod" />`,
      },
    ],
    props: [
      { name: "size", type: '"sm" | "md"', defaultValue: '"md"', description: "Anahtar boyutu." },
      { name: "checked / defaultChecked", type: "boolean", description: "Açık/kapalı durumu." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Başparmak kayma animasyonunu kapatır." },
    ],
  },
  {
    id: "textarea",
    title: "Textarea",
    description: "Üst etiket, ipucu desteği ve yumuşak dolgulu yüzeye sahip çok satırlı metin alanı.",
    importStatement: 'import { Textarea } from "flaris-ui";',
    examples: [
      {
        title: "Etiketli ve Hatalı Durum",
        align: "start",
        render: () => (
          <div className="sc-demo-col" style={{ maxWidth: 420 }}>
            <Textarea
              label="Proje Notu"
              required
              hint="En fazla 280 karakter önerilir."
              placeholder="Proje hakkında kısa bir açıklama yazın..."
            />
            <Textarea
              label="Hata Örneği"
              defaultValue="Eksik doğrulama örneği"
              error="Bu alan boş bırakılamaz."
              resize="none"
            />
          </div>
        ),
        code: `<Textarea label="Proje Notu" required hint="Kısa bir açıklama ekleyin." placeholder="Yazın..." />`,
      },
    ],
    props: [
      { name: "label / hint / error", type: "ReactNode", description: "Üst başlık ve alt yardımcı/hata metinleri." },
      { name: "resize", type: '"none" | "vertical" | "both"', defaultValue: '"vertical"', description: "Kullanıcı boyutlandırma davranışı." },
      { name: "invalid", type: "boolean", defaultValue: "false", description: "Hata durumunu işaretler." },
    ],
  },
  {
    id: "toast",
    title: "Toast",
    isNew: true,
    basePrimitive: "@base-ui/react/toast",
    description: "Yığılabilen (stacked), kaydırılarak kapatılabilen ve durum ikonlu bildirim sistemi.",
    importStatement: 'import { ToastProvider, useToast } from "flaris-ui";',
    examples: [
      {
        title: "Durum Bildirimlerini Tetikle",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <ToastDemo disableAnimation={disableAnimation} />
        ),
        code: `const toast = useToast();

toast.add({
  title: "Değişiklikler kaydedildi",
  description: "Ayarlarınız güncellendi.",
  type: "success",
});`,
      },
    ],
    props: [
      { name: "type", type: '"default" | "success" | "warning" | "danger"', defaultValue: '"default"', description: "Bildirim ikonu ve tonu." },
      { name: "timeout (Provider)", type: "number", defaultValue: "4200", description: "Otomatik kapanma süresi (ms)." },
      { name: "limit (Provider)", type: "number", defaultValue: "3", description: "Aynı anda görünen maksimum bildirim." },
    ],
  },
  {
    id: "tooltip",
    title: "Tooltip",
    basePrimitive: "@base-ui/react/tooltip",
    description: "Kısa açıklayıcı metinler için gecikme ve konum kontrollü ipucu baloncuğu.",
    importStatement: 'import { Tooltip } from "flaris-ui";',
    examples: [
      {
        title: "Yönler ve Hızlı Kullanım",
        supportsMotionToggle: true,
        render: ({ disableAnimation }) => (
          <div className="sc-demo-stage">
            <Tooltip content="Üstte görünür" side="top" disableAnimation={disableAnimation}>
              <Button variant="outline">Üst</Button>
            </Tooltip>
            <Tooltip content="Altta görünür" side="bottom" disableAnimation={disableAnimation}>
              <Button variant="outline">Alt</Button>
            </Tooltip>
            <Tooltip content="Sağda görünür" side="right" disableAnimation={disableAnimation}>
              <Button variant="soft">Sağ</Button>
            </Tooltip>
          </div>
        ),
        code: `<Tooltip content="Kısa ipucu metni" side="top">
  <Button variant="outline">Üzerine Gel</Button>
</Tooltip>`,
      },
    ],
    props: [
      { name: "content", type: "ReactNode", description: "Baloncuk içinde gösterilecek içerik." },
      { name: "side", type: '"top" | "bottom" | "left" | "right"', defaultValue: '"top"', description: "Baloncuk yönü." },
      { name: "delay", type: "number", defaultValue: "180", description: "Açılma gecikmesi (ms)." },
      { name: "disableAnimation", type: "boolean", defaultValue: "false", description: "Ölçek/opaklık geçişini kapatır." },
    ],
  },
];
