/* import React from "react";

import "./Layers.styles.scss";
import LayersTreeView from "./LayersTreeView/LayersTreeView.component";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

class Layers extends React.Component {
  render() {
    const { layersListStatus, handleLayersStatus, handleLayersClosing } = this.props;

    return (
      <div className="layers-container">
        <div className="layers-header">
          <h2>Couches</h2>
          <div className="layers-closing" onClick={handleLayersClosing}>
            <FontAwesomeIcon icon={faXmark} size="2xl" />
          </div>
        </div>
        <div className="layers-groups">
          <LayersTreeView
            layersList={layersListStatus}
            handleLayersList={handleLayersStatus}
          />
        </div>
      </div>
    );
  }
}

export default Layers;
 */

import { useContext } from "react";
import MyLayers from "./MyLayers/MyLayers.component";
import Catalog from "./Catalog/Catalog.component";

import {
  LayersContainer,
  LayersNavTabs,
  LayersTabContent,
  LayersNavTabsItem,
} from "./Layers.styles";
import { MapContext } from "../../../contexts/map.context";

const Layers = () => {
  const { activeLayersNavTab, setActiveLayersNavTab, activeLayersList } =
    useContext(MapContext);

  return (
    <LayersContainer>
      <LayersNavTabs>
        <LayersNavTabsItem
          $isactive={activeLayersNavTab === "MyLayers"}
          onClick={() => setActiveLayersNavTab("MyLayers")}
        >
          MES COUCHES{" "}
          {activeLayersList.length > 0 && (
            <span>{`(${activeLayersList.length})`}</span>
          )}
        </LayersNavTabsItem>
        <LayersNavTabsItem
          $isactive={activeLayersNavTab === "Catalog"}
          onClick={() => setActiveLayersNavTab("Catalog")}
        >
          CATALOGUE
        </LayersNavTabsItem>
      </LayersNavTabs>
      <LayersTabContent>
        {activeLayersNavTab === "MyLayers" ? <MyLayers /> : <Catalog />}
      </LayersTabContent>
    </LayersContainer>
  );
};

export default Layers;
