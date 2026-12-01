import * as React from "react";
import { ChevronDown } from "lucide-react";

export interface SidebarTreeItem {
  id: string;
  label: string;
  href: string;
  isNew?: boolean;
}

export interface SidebarTreeGroup {
  id: string;
  title: string;
  defaultOpen?: boolean;
  items: SidebarTreeItem[];
}

interface SidebarTreeProps {
  groups: SidebarTreeGroup[];
  activeId: string;
  onNavigate: (id: string) => void;
}

export function SidebarTree({ groups, activeId, onNavigate }: SidebarTreeProps) {
  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const g of groups) {
      initial[g.id] = g.defaultOpen ?? true;
    }
    return initial;
  });

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside className="sc-sidebar" aria-label="Bileşen listesi">
      {groups.map((group) => {
        const isOpen = openGroups[group.id] ?? true;
        return (
          <div key={group.id} className="sc-tree-group">
            <button
              type="button"
              className="sc-tree-trigger"
              data-open={isOpen ? "true" : "false"}
              aria-expanded={isOpen}
              onClick={() => toggleGroup(group.id)}
            >
              <span>{group.title}</span>
              <ChevronDown size={14} className="sc-tree-chevron" aria-hidden="true" />
            </button>

            {isOpen && (
              <ul className="sc-tree-list">
                {group.items.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id} className="sc-tree-item">
                      <a
                        href={item.href}
                        className="sc-tree-link"
                        data-active={isActive ? "true" : undefined}
                        aria-current={isActive ? "page" : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.id);
                        }}
                      >
                        <span>{item.label}</span>
                        {item.isNew && <span className="sc-new-pill">NEW</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </aside>
  );
}
