import React, { useContext, useState } from "react";
import { useMemo } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, arrayMove } from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { SortableOverlay } from "../SortableOverlay/SortableOverlay.component";
import { MapContext } from "../../../../../contexts/map.context";

import { MyLayersList } from "../MyLayers.styles";

const SortableList = ({ items, onChange, renderItem }) => {
  const { reorderLayer } = useContext(MapContext);

  const [active, setActive] = useState(null);

  const activeItem = useMemo(
    () => items.find((item) => item.id === active?.id),
    [active, items]
  );

  const sensors = useSensors(useSensor(PointerSensor));

  return (
    <DndContext
      modifiers={[restrictToVerticalAxis]}
      sensors={sensors}
      onDragStart={({ active }) => {
        setActive(active);
      }}
      onDragEnd={({ active, over }) => {
        if (over && active.id !== over?.id) {
          const activeIndex = items.findIndex(({ id }) => id === active.id);
          const overIndex = items.findIndex(({ id }) => id === over.id);

          reorderLayer(activeIndex, overIndex);

          onChange(arrayMove(items, activeIndex, overIndex));
        }
        setActive(null);
      }}
      onDragCancel={() => {
        setActive(null);
      }}
    >
      <SortableContext items={items}>
        <MyLayersList>
          {items.map((item) => (
            <React.Fragment key={item.id}>{renderItem(item)}</React.Fragment>
          ))}
        </MyLayersList>
      </SortableContext>
      <SortableOverlay overlayModifiers={[restrictToVerticalAxis]}>
        {activeItem ? renderItem(activeItem) : null}
      </SortableOverlay>
    </DndContext>
  );
};

export default SortableList;
