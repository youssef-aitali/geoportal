import { useContext, useEffect, useRef } from "react";

import mapboxgl from "mapbox-gl";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";
import { User } from "lucide-react";

import { MapContext } from "@/contexts/map.context";
import logo from "@/assets/images/geoportal-logo.png";
import {
  NavBarContainer,
  LogoContainer,
  SearchContainer,
  SelectedThemeLoginContainer,
} from "./NavBar.styles";

const NavBar = () => {
  const {
    selectedTheme,
    mainMap,
    activeNavs,
    handleFooterNavs,
    activeLayersNavTab,
    setActiveLayersNavTab,
    showThemes,
    setShowThemes,
  } = useContext(MapContext);

  const searchInputRef = useRef("");

  useEffect(() => {
    const geocoder = new MapboxGeocoder({
      accessToken: import.meta.env.VITE_MAPBOX_API_KEY,
      mapboxgl: mapboxgl,
      placeholder: "Rechercher des addresses",
      bbox: [-7.33, 31.33, -5.4, 33.25],
      language: "fr",
    });

    if (mainMap && !searchInputRef.current.hasChildNodes())
      searchInputRef.current.appendChild(geocoder.onAdd(mainMap));
  }, [mainMap]);

  const toggleThemesList = () => {
    if (activeNavs.primaryNav !== "Layers") {
      handleFooterNavs("Layers");
      setActiveLayersNavTab("Catalog");
      !showThemes && setShowThemes(true);
    } else if (
      activeNavs.primaryNav === "Layers" &&
      activeLayersNavTab === "MyLayers"
    ) {
      setActiveLayersNavTab("Catalog");
      !showThemes && setShowThemes(true);
    } else if (
      activeNavs.primaryNav === "Layers" &&
      activeLayersNavTab === "Catalog"
    ) {
      showThemes ? handleFooterNavs("Layers") : setShowThemes(true);
    }
  };

  return (
    <NavBarContainer>
      <LogoContainer
        to="https://github.com/youssef-aitali"
        target="_blank"
        rel="noopener"
      >
        <img alt="Logo de mon profil GitHub" src={logo} />
      </LogoContainer>
      <SearchContainer ref={searchInputRef} />
      <SelectedThemeLoginContainer>
        <div onClick={toggleThemesList}>{selectedTheme.label}</div>
        <div>
          <User />
        </div>
      </SelectedThemeLoginContainer>
    </NavBarContainer>
  );
};

export default NavBar;
