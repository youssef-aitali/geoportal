import { createContext, useMemo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { MyLayersItemContainer } from "../MyLayers.styles";

export const SortableItemContext = createContext({
  attributes: {},
  listeners: undefined,
  ref() {},
});

const SortableItem = ({ children, id }) => {
  const {
    attributes,
    isDragging,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const context = useMemo(
    () => ({
      attributes,
      listeners,
      ref: setActivatorNodeRef,
    }),
    [attributes, listeners, setActivatorNodeRef]
  );

  const style = {
    opacity: isDragging ? 0.4 : undefined,
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <SortableItemContext.Provider value={context}>
      <MyLayersItemContainer ref={setNodeRef} style={style}>
        {children}
      </MyLayersItemContainer>
    </SortableItemContext.Provider>
  );
};

export default SortableItem;
