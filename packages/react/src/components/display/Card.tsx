import type { CSSProperties, ElementType, HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cx } from "../../cx";

export type CardVariant = "line" | "frame" | "rule";

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** line = hairline box, frame = full-contrast 1px box, rule = top rule only (wall-label) */
  variant?: CardVariant;
  media?: ReactNode;
  caption?: ReactNode;
  title?: ReactNode;
  footer?: ReactNode;
  /** Makes the whole card a link */
  href?: string;
  onClick?: MouseEventHandler;
  disabled?: boolean;
  children?: ReactNode;
}

/** Content card framed by lines, never shadows. */
export function Card({
  variant = "line",
  media,
  caption,
  title,
  footer,
  href,
  onClick,
  disabled = false,
  className,
  children,
  ...rest
}: CardProps) {
  const interactive = Boolean(href || onClick);
  const Tag = (href ? "a" : interactive ? "button" : "article") as ElementType;
  const extra =
    Tag === "button"
      ? { type: "button", style: { textAlign: "left", font: "inherit", width: "100%" } as CSSProperties }
      : {};
  return (
    <Tag
      className={cx(
        "v-card",
        variant !== "line" && `v-card--${variant}`,
        interactive && "v-card--interactive",
        className,
      )}
      href={href}
      onClick={onClick}
      aria-disabled={disabled || undefined}
      {...extra}
      {...rest}
    >
      {media && <div className="v-card__media">{media}</div>}
      {(caption || title || children) && (
        <div className="v-card__body">
          {caption && <span className="v-caption">{caption}</span>}
          {title && <h3 className="v-card__title">{title}</h3>}
          {children && <div className="v-text v-text--small v-text--muted">{children}</div>}
        </div>
      )}
      {footer && <div className="v-card__footer">{footer}</div>}
    </Tag>
  );
}
