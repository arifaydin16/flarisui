import type { ComponentPageDef } from "../components/ComponentPageLayout";
import type { SidebarTreeGroup } from "../components/SidebarTree";
import { actionAndDisplayPages } from "./actionAndDisplayPages";
import { formAndOverlayPages } from "./formAndOverlayPages";

export const componentPages: ComponentPageDef[] = [
  ...actionAndDisplayPages,
  ...formAndOverlayPages,
].sort((a, b) => a.title.localeCompare(b.title));

export const componentPageMap = new Map<string, ComponentPageDef>(
  componentPages.map((p) => [p.id, p])
);

export const sidebarGroups: SidebarTreeGroup[] = [
  {
    id: "getting-started",
    title: "BAŞLANGIÇ",
    defaultOpen: true,
    items: [
      { id: "overview", label: "Genel Bakış & Kurulum", href: "#/overview" },
      { id: "motion", label: "Animasyon Sistemi", href: "#/motion", isNew: true },
    ],
  },
  {
    id: "base",
    title: "BASE",
    defaultOpen: true,
    items: componentPages.map((page) => ({
      id: page.id,
      label: page.title,
      href: `#/components/${page.id}`,
      isNew: page.isNew,
    })),
  },
];

export const orderedPageIds: string[] = [
  "overview",
  "motion",
  ...componentPages.map((p) => p.id),
];

export function getPageMeta(id: string): { id: string; title: string; href: string } {
  if (id === "overview") {
    return { id: "overview", title: "Genel Bakış & Kurulum", href: "#/overview" };
  }
  if (id === "motion") {
    return { id: "motion", title: "Animasyon Sistemi", href: "#/motion" };
  }
  const found = componentPageMap.get(id);
  return {
    id,
    title: found?.title ?? id,
    href: `#/components/${id}`,
  };
}

export function parseRouteFromHash(hash: string): string {
  const cleaned = hash.replace(/^#\/?/, "").trim();
  if (!cleaned || cleaned === "overview") return "overview";
  if (cleaned === "motion") return "motion";
  const match = cleaned.match(/^components\/([a-z0-9-]+)$/i);
  if (match && componentPageMap.has(match[1])) {
    return match[1];
  }
  if (componentPageMap.has(cleaned)) {
    return cleaned;
  }
  return "overview";
}
