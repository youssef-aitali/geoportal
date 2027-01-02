import { useContext } from "react";
import { MapContext } from "../../../../contexts/map.context";

import {
  MyLayersContainer,
  MyLayersItem,
  InfoIcon,
  ShowOptionsIcon,
  DeleteIcon,
  CloseOptionsIcon,
  MyLayersItemOptions,
  VisibilityIcon,
  VisibilityOffIcon,
  ButtonGroup,
  OpacitySlider,
  ZoomToExtentIcon,
  EditIcon,
} from "./MyLayers.styles";
import SortableList from "./SortableList/SortableList.component";
import SortableItem from "./SortableItem/SortableItem.component";
import { DragHandleIcon } from "./DragHandle/DragHandle.component";

const MyLayers = () => {
  const {
    activeLayersList,
    setActiveLayersList,
    deleteLayer,
    toggleLayerOptionsVisibility,
    handeLayerOpacity,
    toggleLayerOpacityHandler,
    setActiveLayersNavTab,
    handleFooterNavs,
    setMetadataDialog,
    mainMap,
    zoomToFeatureExtent,
    handleInputOverlayEdit,
  } = useContext(MapContext);

  const handeDeleteLayer = (layerId, sourceType) => {
    deleteLayer(layerId, sourceType);
  };

  const handleAddLayerFromCatalog = () => {
    setActiveLayersNavTab("Catalog");
  };

  const handleAddOverlays = () => {
    handleFooterNavs("Overlays");
  };

  const handleShowOptions = (layerId) => {
    toggleLayerOptionsVisibility(layerId);
  };

  const handleOpacityChange = (layerId, newOpacity) => {
    handeLayerOpacity(layerId, newOpacity);
  };

  const toggleLayerOpacity = (layerId) => {
    toggleLayerOpacityHandler(layerId);
  };

  const handeZoomToLayerExtent = (currentActiveLayer) => {
    let layerGeometry;

    if (currentActiveLayer.sourcesDefs.mainSource.sourceType !== "geojson") {
      let layerBoundingBox = mainMap.getSource(
        currentActiveLayer.sourcesDefs.mainSource.sourceId
      ).bounds;

      layerGeometry = {
        type: "Polygon",
        coordinates: [
          [
            [layerBoundingBox[0], layerBoundingBox[1]],
            [layerBoundingBox[2], layerBoundingBox[3]],
          ],
        ],
      };
    } else {
      layerGeometry = mainMap.getSource(
        currentActiveLayer.sourcesDefs.mainSource.sourceId
      )._data.geometry;
      console.log(
        mainMap.getSource(currentActiveLayer.sourcesDefs.mainSource.sourceId)
          ._data.geometry
      );
    }

    zoomToFeatureExtent(layerGeometry);
  };

  const handleOverlayEdit = (activeLayerId) => {
    handleInputOverlayEdit(activeLayerId);
  };

  return (
    <MyLayersContainer>
      <SortableList
        items={activeLayersList}
        onChange={setActiveLayersList}
        renderItem={(activeLayer) => (
          <SortableItem id={activeLayer.id}>
            <MyLayersItem>
              <div>
                <DragHandleIcon />
                <InfoIcon
                  $isOverlayer={
                    activeLayer.sourcesDefs.mainSource.sourceType === "geojson"
                  }
                  onClick={() =>
                    activeLayer.sourcesDefs.mainSource.sourceType !==
                      "geojson" &&
                    setMetadataDialog({
                      isOpen: true,
                      layerLabel: activeLayer.title,
                      layerMetadata: activeLayer.metadata,
                    })
                  }
                />
                <span onClick={() => handleShowOptions(activeLayer.id)}>
                  {activeLayer.title}
                </span>
              </div>
              <div>
                {activeLayer.showOptions ? (
                  <CloseOptionsIcon
                    onClick={() => handleShowOptions(activeLayer.id)}
                  />
                ) : (
                  <ShowOptionsIcon
                    onClick={() => handleShowOptions(activeLayer.id)}
                  />
                )}
                <DeleteIcon
                  onClick={() =>
                    handeDeleteLayer(
                      activeLayer.id,
                      activeLayer.sourcesDefs.mainSource.sourceType
                    )
                  }
                />
              </div>
            </MyLayersItem>
            {activeLayer.showOptions && (
              <MyLayersItemOptions>
                <div>
                  <div onClick={() => toggleLayerOpacity(activeLayer.id)}>
                    {activeLayer.isOpacityDisabled ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </div>
                  <OpacitySlider
                    type="range"
                    id="layerOpacityCheckBox"
                    name="layerOpacity"
                    min="0"
                    max="100"
                    step="0.1"
                    value={
                      activeLayer.isOpacityDisabled
                        ? 0
                        : parseInt(activeLayer.layerOpacity, 10)
                    }
                    onChange={(e) =>
                      handleOpacityChange(
                        activeLayer.id,
                        parseInt(e.target.value, 10)
                      )
                    }
                  />
                </div>
                <div>
                  {activeLayer.sourcesDefs.mainSource.sourceType ===
                    "geojson" && (
                    <EditIcon
                      onClick={() => handleOverlayEdit(activeLayer.id)}
                    />
                  )}
                  <ZoomToExtentIcon
                    onClick={() => handeZoomToLayerExtent(activeLayer)}
                  />
                </div>
              </MyLayersItemOptions>
            )}
          </SortableItem>
        )}
      />
      <ButtonGroup>
        <button onClick={handleAddLayerFromCatalog}>
          + Ajouter une couche
        </button>
        <button onClick={handleAddOverlays}>+ Ajouter une délimitation</button>
      </ButtonGroup>
    </MyLayersContainer>
  );
};

export default MyLayers;
