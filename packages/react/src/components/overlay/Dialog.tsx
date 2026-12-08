import { Dialog as AriaDialog, Heading, Modal, ModalOverlay } from "react-aria-components";
import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "../../cx";
import { CloseButton } from "../internal/CloseButton";

export interface DialogProps {
  open?: boolean;
  onClose?: () => void;
  title?: ReactNode;
  /** Action row, right-aligned below a hairline */
  footer?: ReactNode;
  /** px or CSS length, default 560 */
  width?: number | string;
  /**
   * Position absolutely inside the nearest positioned ancestor instead of the viewport.
   * A contained dialog renders in place (no portal) and is non-modal: it doesn't lock
   * page scroll or hide the rest of the page. Escape and a backdrop click still close it.
   */
  contained?: boolean;
  children?: ReactNode;
  className?: string;
}

/** Modal dialog: white panel with a 1px black frame over a translucent, blurred backdrop. */
export function Dialog({ open = false, onClose, title, footer, width = 560, contained = false, children, className }: DialogProps) {
  const dialogStyle = { "--_w": typeof width === "number" ? `${width}px` : width } as CSSProperties;
  const titleId = useId();
  const content = (
    <>
      {(title || onClose) && (
        <div className="v-dialog__head">
          {title && (
            <Heading id={titleId} slot="title" className="v-dialog__title">
              {title}
            </Heading>
          )}
          {onClose && <CloseButton onPress={onClose} />}
        </div>
      )}
      <div className="v-dialog__body">{children}</div>
      {footer && <div className="v-dialog__foot">{footer}</div>}
    </>
  );

  if (contained) {
    // ModalOverlay always portals to <body>, locks page scroll and aria-hides everything
    // else, so it can't be confined to a container. Render in place instead.
    if (!open) return null;
    return (
      <div
        className="v-dialog-backdrop v-dialog-backdrop--contained"
        onMouseDown={(event) => event.target === event.currentTarget && onClose?.()}
        // Key events from inside the dialog bubble up here.
        onKeyDown={(event) => {
          if (event.key === "Escape" && onClose) {
            event.stopPropagation();
            onClose();
          }
        }}
      >
        <AriaDialog className={cx("v-dialog", className)} style={dialogStyle} aria-labelledby={title ? titleId : undefined}>
          {content}
        </AriaDialog>
      </div>
    );
  }

  return (
    <ModalOverlay isOpen={open} onOpenChange={(isOpen) => !isOpen && onClose?.()} className="v-dialog-backdrop">
      <Modal className={cx("v-dialog", className)} style={dialogStyle}>
        {/* Explicit id/aria-labelledby, not the Heading slot's own id: react-aria's
            useSlotId only looks for the heading on mount, so a title added after the
            dialog is already open would otherwise never get linked as its name. */}
        <AriaDialog className="v-dialog__section" aria-labelledby={title ? titleId : undefined}>
          {content}
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
}
