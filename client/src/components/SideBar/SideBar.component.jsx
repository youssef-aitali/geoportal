/* import React from "react";
import Layers from "./Layers/Layers.component";
import Overlays from "./Overlays/Overlays.component";
import Info from "./Info/Info.component";
import Legends from "./Legends/Legends.component";

class SideBar extends React.Component {
  render() {
    switch (this.props.selectedOption) {
      case "Layers":
        return (
          <Layers
            layersListStatus={this.props.layersListVisibility}
            handleLayersStatus={this.props.handleLayersVisibility}
            handleLayersClosing={this.props.handleSidbarClosing}
          />
        );
      case "Overlays":
        return (
          <Overlays handleOverlaysClosing={this.props.handleSidbarClosing} />
        );
      case "Info":
        return (
          <Info
            popups_data={this.props.popups_infos}
            handleInfoClosing={this.props.handleSidbarClosing}
          />
        );
      case "Legends":
        return <Legends />;
      default:
        return null;
    }
  }
}

export default SideBar;
 */

import { useContext } from "react";
import Layers from "./Layers/Layers.component";

import {
  SidebarContainer,
  SidebarHeader,
  CloseSideBarIcon,
  SidebarBody,
} from "./SideBar.styles";
import { MapContext } from "../../contexts/map.context";
import Info from "./Info/Info.component";
import Overlays from "./Overlays/Overlays.component";

export const SIDEBAR_NAVS = {
  Layers: {
    title: "Couches",
    element: <Layers />,
  },
  Overlays: {
    title: "Superpositions",
    element: <Overlays />,
  },
  Info: {
    title: "Infos",
    element: <Info />,
  },
  Legend: {
    title: "Légende",
    element: <p>Legend body</p>,
  },
};

const SideBar = () => {
  const { activeNavs, setActiveNavs, setSideBarVisibility } =
    useContext(MapContext);

  const handleSideBarClosing = () => {
    setActiveNavs({ ...activeNavs, primaryNav: null });
    setSideBarVisibility(false);
  };

  return (
    <SidebarContainer>
      <SidebarHeader>
        <h2>{SIDEBAR_NAVS[activeNavs.primaryNav].title.toUpperCase()}</h2>
        <CloseSideBarIcon fontSize={"large"} onClick={handleSideBarClosing} />
      </SidebarHeader>
      <SidebarBody>{SIDEBAR_NAVS[activeNavs.primaryNav].element}</SidebarBody>
    </SidebarContainer>
  );
};

export default SideBar;
