import { DragOverlay, defaultDropAnimationSideEffects } from "@dnd-kit/core";

const dropAnimationConfig = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: "0.4",
      },
    },
  }),
};

export function SortableOverlay({ overlayModifiers, children }) {
  return (
    <DragOverlay
      dropAnimation={dropAnimationConfig}
      modifiers={overlayModifiers}
    >
      {children}
    </DragOverlay>
  );
}
