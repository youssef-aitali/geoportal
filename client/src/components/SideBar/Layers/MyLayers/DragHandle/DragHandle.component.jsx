import { useContext } from "react";
import { DragIcon } from "../MyLayers.styles";
import { SortableItemContext } from "../SortableItem/SortableItem.component";

export function DragHandleIcon() {
  const { attributes, listeners, ref } = useContext(SortableItemContext);

  return <DragIcon {...attributes} {...listeners} ref={ref} />;
}
