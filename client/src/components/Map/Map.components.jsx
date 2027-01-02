import { useContext, useEffect } from "react";
import mapboxgl from "mapbox-gl";
import FitExtentControl from "../Map_Controls/FitExtent_Control/FitExtent";
import BasemapsControl from "../Map_Controls/Basemaps_Control/Basemaps";
import CollapsibleControl from "../Map_Controls/Collapsible_Control/Collapsible";
import { MapContext } from "../../contexts/map.context";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "./Map.styles.scss";

//Defining mapbox key
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_API_KEY;

//Defining mapbox arabic label support
mapboxgl.setRTLTextPlugin(
  "https://api.mapbox.com/mapbox-gl-js/plugins/mapbox-gl-rtl-text/v0.2.3/mapbox-gl-rtl-text.js",
  null,
  true, // Lazy load the plugin
);

const Map = () => {
  const { initializeMap } = useContext(MapContext);

  useEffect(() => {
    //Instaniate Map object
    const map = new mapboxgl.Map({
      container: "map-container",
      style: "mapbox://styles/youssefaitali/cli7l6oey02ov01pr84tbhkbc",
      center: [-6.361245, 32.32947],
      zoom: 8,
      minZoom: 7,
      attributionControl: false,
      logoPosition: "bottom-right",
    });

    initializeMap(map);

    map.addControl(new mapboxgl.NavigationControl(), "top-left");
    map.addControl(new mapboxgl.FullscreenControl(), "top-left");
    map.addControl(new FitExtentControl(), "top-left");
    map.addControl(new BasemapsControl(), "top-right");
    map.addControl(new mapboxgl.AttributionControl(), "bottom-left");
    map.addControl(new CollapsibleControl(), "bottom-right");
    map.addControl(
      new mapboxgl.GeolocateControl({
        positionOptions: {
          enableHighAccuracy: true,
        },
        trackUserLocation: true,
        showUserHeading: true,
      }),
      "bottom-right",
    );

    //const draw = new MapboxDraw({
    // Adds the LotsOfPointsMode to the built-in set of modes
    //defaultMode: "draw_circle",
    //modes: { ...MapboxDraw.modes, draw_circle: DrawCircleMode },
    //displayControlsDefault: false,
    // Select which mapbox-gl-draw control buttons to add to the map.
    /* controls: {
        polygon: true,
        trash: true,
      }, */
    // Set mapbox-gl-draw to draw by default.
    // The user does not have to click the polygon control button first.
    //});
    //map.addControl(draw, "top-left");
  }, []);

  return <div id="map-container" />;
};

export default Map;
