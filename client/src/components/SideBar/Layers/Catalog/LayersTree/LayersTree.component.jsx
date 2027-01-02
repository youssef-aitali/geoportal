import { useContext } from "react";
import { MapContext } from "../../../../../contexts/map.context";
import LayersTreeBranch from "./LayerTreeBranch/LayersTreeBranch.component";

const LayersTree = ({ treeData }) => {
  const { themesList } = useContext(MapContext);

  const subthemesIds = treeData.subthemesIds;

  return subthemesIds.map((id) => (
    <LayersTreeBranch key={id} id={id} subThemesById={themesList} level={0} />
  ));
};

export default LayersTree;
