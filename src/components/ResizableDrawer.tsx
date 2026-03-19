import { useRef, useCallback, useEffect, useState } from "react";
import {
  Drawer,
  DrawerContent,
} from "@heroui/drawer";
import { Button } from "@heroui/button";
import { GripVertical, X } from "lucide-react";

interface ResizableDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  minWidth?: number;
  maxWidth?: number;
  defaultWidth?: number;
  secondaryContent?: React.ReactNode;
  secondaryTitle?: string;
  secondaryFooter?: React.ReactNode;
  isSecondaryOpen?: boolean;
  onSecondaryClose?: () => void;
  secondaryWidth?: number;
}

const MIN_PANEL_WIDTH = 280;

export default function ResizableDrawer({
  isOpen,
  onClose,
  title,
  children,
  footer,
  minWidth = 320,
  maxWidth = 1200,
  defaultWidth = 420,
  secondaryContent,
  secondaryTitle,
  secondaryFooter,
  isSecondaryOpen = false,
  onSecondaryClose,
  secondaryWidth: defaultSecondaryWidth = 400,
}: ResizableDrawerProps) {
  const [primaryWidth, setPrimaryWidth] = useState(defaultWidth);
  const [secWidth, setSecWidth] = useState(defaultSecondaryWidth);

  // Refs for outer (left edge) resize
  const isOuterResizing = useRef(false);
  const outerStartX = useRef(0);
  const outerStartTotal = useRef(0);

  // Refs for inner (divider) resize
  const isInnerResizing = useRef(false);
  const innerStartX = useRef(0);
  const innerStartPrimary = useRef(0);
  const innerStartSecondary = useRef(0);

  const totalWidth = isSecondaryOpen ? primaryWidth + secWidth : primaryWidth;

  /* ── Outer left-edge resize (changes total drawer width) ── */
  const handleOuterMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      isOuterResizing.current = true;
      outerStartX.current = e.clientX;
      outerStartTotal.current = totalWidth;
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    },
    [totalWidth],
  );

  /* ── Inner divider resize (redistributes width between panels) ── */
  const handleInnerMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      isInnerResizing.current = true;
      innerStartX.current = e.clientX;
      innerStartPrimary.current = primaryWidth;
      innerStartSecondary.current = secWidth;
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    },
    [primaryWidth, secWidth],
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isOuterResizing.current) {
        // Drag left edge → expand/shrink total drawer from the left
        const delta = outerStartX.current - e.clientX;
        // Cap at 80% of viewport width on desktop
        const viewportMax = Math.min(maxWidth, Math.floor(window.innerWidth * 0.95));
        const newTotal = Math.min(
          Math.max(outerStartTotal.current + delta, isSecondaryOpen ? MIN_PANEL_WIDTH * 2 : minWidth),
          viewportMax,
        );

        if (isSecondaryOpen) {
          // Keep secondary width, adjust primary
          const newPrimary = newTotal - secWidth;

          if (newPrimary >= MIN_PANEL_WIDTH) {
            setPrimaryWidth(newPrimary);
          }
        } else {
          setPrimaryWidth(newTotal);
        }
      }

      if (isInnerResizing.current) {
        // Drag divider → resize secondary panel width
        // Primary width stays constant, total drawer width changes
        // This makes the primary panel slide left/right
        const delta = innerStartX.current - e.clientX;
        const newSecondary = Math.min(
          Math.max(innerStartSecondary.current + delta, MIN_PANEL_WIDTH),
          maxWidth - primaryWidth,
        );

        setSecWidth(newSecondary);
      }
    };

    const handleMouseUp = () => {
      if (isOuterResizing.current || isInnerResizing.current) {
        isOuterResizing.current = false;
        isInnerResizing.current = false;
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [minWidth, maxWidth, isSecondaryOpen, secWidth, primaryWidth]);

  // Reset widths when opening
  useEffect(() => {
    if (isOpen) {
      setPrimaryWidth(defaultWidth);
      setSecWidth(defaultSecondaryWidth);
    }
  }, [isOpen, defaultWidth, defaultSecondaryWidth]);

  const isAnyResizing = isOuterResizing.current || isInnerResizing.current;

  return (
    <Drawer
      classNames={{
        base: "!max-w-none rounded-l-sm rounded-r-none",
        header: "border-b border-divider p-0",
        body: "p-0",
        footer: "border-t border-divider p-0",
        closeButton: "hidden",
      }}
      hideCloseButton
      isOpen={isOpen}
      placement="right"
      size="full"
      style={{
        width: `${totalWidth}px`,
        transition: isAnyResizing ? "none" : "width 0.3s ease-out",
      }}
      onClose={onClose}
    >
      <DrawerContent>
        {() => (
          <>
            {/* Outer Resize Handle — left edge of whole drawer */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1.5 cursor-col-resize group hover:bg-success/40 active:bg-success/60 transition-colors duration-150 z-50"
              role="separator"
              tabIndex={0}
              onMouseDown={handleOuterMouseDown}
            >
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-5 h-10 flex items-center justify-center">
                <GripVertical className="text-default-400 group-hover:text-default-600 transition-colors" size={14} />
              </div>
            </div>

            {/* Panels container */}
            <div className="flex h-full">
              {/* Primary Panel */}
              <div
                className="flex flex-col h-full overflow-hidden flex-shrink-0"
                style={{ width: `${primaryWidth}px` }}
              >
                {title && (
                  <div className="flex items-center justify-between h-14 px-4 border-b border-divider flex-shrink-0">
                    <h2 className="text-sm font-semibold text-foreground">{title}</h2>
                    <Button isIconOnly size="sm" variant="light" onPress={onClose}>
                      <X size={18} />
                    </Button>
                  </div>
                )}
                <div className="flex-1 overflow-y-auto p-4">{children}</div>
                {footer && (
                  <div className="border-t border-divider p-3 flex-shrink-0">{footer}</div>
                )}
              </div>

              {/* Inner Divider — resizable between primary & secondary */}
              {isSecondaryOpen && secondaryContent && (
                <>
                  <div
                    className="w-1 flex-shrink-0 cursor-col-resize group hover:bg-success/40 active:bg-success/60 transition-colors duration-150 relative bg-divider"
                    role="separator"
                    tabIndex={0}
                    onMouseDown={handleInnerMouseDown}
                  >
                    <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-5 h-10 flex items-center justify-center">
                      <GripVertical className="text-default-400 group-hover:text-default-600 transition-colors" size={14} />
                    </div>
                  </div>

                  {/* Secondary Panel */}
                  <div
                    className="flex flex-col h-full overflow-hidden animate-secondarySlideIn flex-shrink-0"
                    style={{ width: `${secWidth}px` }}
                  >
                    <div className="flex items-center justify-between h-14 px-4 border-b border-divider flex-shrink-0">
                      <h2 className="text-sm font-semibold text-foreground">
                        {secondaryTitle || "Details"}
                      </h2>
                      <Button isIconOnly size="sm" variant="light" onPress={onSecondaryClose}>
                        <X size={18} />
                      </Button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4">{secondaryContent}</div>
                    {secondaryFooter && (
                      <div className="border-t border-divider p-3 flex-shrink-0">
                        {secondaryFooter}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}
