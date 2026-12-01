import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { mergeClassName } from "../utils/cn";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface AvatarProps
  extends React.ComponentPropsWithRef<typeof BaseAvatar.Root> {
  src?: string;
  alt?: string;
  fallback?: React.ReactNode;
  size?: AvatarSize;
  status?: "online" | "busy" | "away" | "offline";
}

function getInitials(name?: string): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  function Avatar(
    { src, alt, fallback, size = "md", status, className, children, ...props },
    ref
  ) {
    return (
      <span className="fl-avatar-wrap" data-size={size}>
        <BaseAvatar.Root
          ref={ref}
          data-size={size}
          className={mergeClassName("fl-avatar", className)}
          {...props}
        >
          {children ?? (
            <>
              {src && <BaseAvatar.Image src={src} alt={alt ?? ""} className="fl-avatar-image" />}
              <BaseAvatar.Fallback className="fl-avatar-fallback">
                {fallback ?? getInitials(alt)}
              </BaseAvatar.Fallback>
            </>
          )}
        </BaseAvatar.Root>
        {status && (
          <span
            className="fl-avatar-status"
            data-status={status}
            aria-label={`Status: ${status}`}
          />
        )}
      </span>
    );
  }
);
