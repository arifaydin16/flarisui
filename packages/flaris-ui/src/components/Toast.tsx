import * as React from "react";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { cn } from "../utils/cn";

export type ToastTone = "default" | "success" | "warning" | "danger";

export interface FlarisToastProviderProps {
  children: React.ReactNode;
  timeout?: number;
  limit?: number;
  disableAnimation?: boolean;
}

function ToastList({ disableAnimation }: { disableAnimation?: boolean }) {
  const { toasts } = BaseToast.useToastManager();
  const { portalProps } = useFlarisMotion({ disableAnimation });

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className="fl-toast-viewport" {...portalProps}>
        {toasts.map((toast) => {
          const tone = (toast.type as ToastTone | undefined) ?? "default";
          return (
            <BaseToast.Root
              key={toast.id}
              toast={toast}
              data-tone={tone}
              {...portalProps}
              className="fl-toast-root"
            >
              <BaseToast.Content className="fl-toast-content">
                <span className="fl-toast-icon" aria-hidden="true">
                  {tone === "success" ? (
                    <CheckCircle2 size={17} />
                  ) : tone === "warning" ? (
                    <TriangleAlert size={17} />
                  ) : tone === "danger" ? (
                    <AlertCircle size={17} />
                  ) : (
                    <Info size={17} />
                  )}
                </span>
                <div className="fl-toast-body">
                  {toast.title && (
                    <BaseToast.Title className="fl-toast-title" />
                  )}
                  {toast.description && (
                    <BaseToast.Description className="fl-toast-description" />
                  )}
                  {toast.actionProps && (
                    <BaseToast.Action className="fl-toast-action" />
                  )}
                </div>
                <BaseToast.Close className="fl-toast-close" aria-label="Dismiss notification">
                  <X size={14} aria-hidden="true" />
                </BaseToast.Close>
              </BaseToast.Content>
            </BaseToast.Root>
          );
        })}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}

export function ToastProvider({
  children,
  timeout = 4200,
  limit = 3,
  disableAnimation,
}: FlarisToastProviderProps) {
  return (
    <BaseToast.Provider timeout={timeout} limit={limit}>
      {children}
      <ToastList disableAnimation={disableAnimation} />
    </BaseToast.Provider>
  );
}

export function useToast() {
  return BaseToast.useToastManager();
}

export const createToastManager = BaseToast.createToastManager;
export { cn };
