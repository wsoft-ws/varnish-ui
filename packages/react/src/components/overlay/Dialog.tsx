import { Dialog as AriaDialog, Heading, Modal, ModalOverlay } from "react-aria-components";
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
  /** Position absolutely inside the nearest positioned ancestor instead of the viewport */
  contained?: boolean;
  children?: ReactNode;
  className?: string;
}

/** Modal dialog: white panel with a 1px black frame over a translucent, blurred backdrop. */
export function Dialog({ open = false, onClose, title, footer, width = 560, contained = false, children, className }: DialogProps) {
  const dialogStyle = { "--_w": typeof width === "number" ? `${width}px` : width } as CSSProperties;
  return (
    <ModalOverlay
      isOpen={open}
      onOpenChange={(isOpen) => !isOpen && onClose?.()}
      className={cx("v-dialog-backdrop", contained && "v-dialog-backdrop--contained")}
    >
      <Modal className={cx("v-dialog", className)} style={dialogStyle}>
        <AriaDialog className="v-dialog__section">
          {(title || onClose) && (
            <div className="v-dialog__head">
              {title && (
                <Heading slot="title" className="v-dialog__title">
                  {title}
                </Heading>
              )}
              {onClose && <CloseButton onPress={onClose} />}
            </div>
          )}
          <div className="v-dialog__body">{children}</div>
          {footer && <div className="v-dialog__foot">{footer}</div>}
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
}
