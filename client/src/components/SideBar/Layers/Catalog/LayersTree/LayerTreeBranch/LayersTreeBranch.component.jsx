import { useContext, useState } from "react";
import { MapContext } from "../../../../../../contexts/map.context";
import LayersTreeNode from "../LayersTreeNode/LayersTreeNode.component";

import {
  InfoIcon,
  LayerCheckBoxItem,
  LayersListContainer,
} from "./LayersTreeBranch.styles";

const LayersTreeBranch = ({ id, subThemesById, level }) => {
  const { toggleLayerVisibility, setMetadataDialog } = useContext(MapContext);

  const [isOpen, setIsOpen] = useState(false);

  const subtheme = subThemesById[id];
  const subthemesIds = subtheme.subthemesIds;

  const hasSubThemes = subthemesIds.length !== 0;

  const renderBranches = () => {
    if (hasSubThemes) {
      const newLevel = level + 1;
      return subthemesIds.map((subthemesId) => (
        <LayersTreeBranch
          key={subthemesId}
          id={subthemesId}
          subThemesById={subThemesById}
          level={newLevel}
        />
      ));
    }

    return (
      <LayersListContainer>
        {subtheme.layers.map((layer) => (
          <LayerCheckBoxItem key={layer.id}>
            <InfoIcon
              onClick={() =>
                setMetadataDialog({
                  isOpen: true,
                  layerLabel: layer.title,
                  layerMetadata: layer.metadata,
                })
              }
            />
            <input
              type="checkbox"
              id={layer.id}
              name={layer.title}
              checked={layer.isChecked}
              onChange={() => toggleLayerVisibility(id, layer.id)}
            />
            <label htmlFor={layer.id}>{layer.title}</label>
          </LayerCheckBoxItem>
        ))}
      </LayersListContainer>
    );
  };

  const toggleSubthemeHandler = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <LayersTreeNode
        item={subtheme}
        level={level}
        toggleSubtheme={toggleSubthemeHandler}
        isOpen={isOpen}
      />
      {isOpen && renderBranches()}
    </>
  );
};

export default LayersTreeBranch;
