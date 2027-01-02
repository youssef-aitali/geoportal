import { useContext } from "react";

import NavBar from "@/components/NavBar/NavBar.components";
import SideBar from "@/components/SideBar/SideBar.component";
import Map from "@/components/Map/Map.components";
import MetadataDialog from "@/components/MetadataDialog/MetadataDialog.component";
import Footer from "@/components/Footer/Footer.component";

import { MapContext } from "@/contexts/map.context";

import {
  MapViewBody,
  MapViewContainer,
  NotificationContainer,
} from "./MapView.styles";

const MapView = () => {
  const {
    sideBarVisibility,
    metadataDialog: { isOpen, layerLabel, layerMetadata },
  } = useContext(MapContext);

  return (
    <>
      <MapViewContainer>
        <NavBar />
        <MapViewBody $sideBarVisibility={sideBarVisibility}>
          {sideBarVisibility && <SideBar />}
          <Map />
        </MapViewBody>
        <Footer />
      </MapViewContainer>
      {isOpen && (
        <MetadataDialog
          dialogTitle={layerLabel}
          dialogContent={layerMetadata}
        />
      )}
      <NotificationContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default MapView;
