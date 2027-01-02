import { createContext, useEffect, useState, useMemo } from "react";
import mapboxgl from "mapbox-gl";
import { ThemeProvider } from "styled-components";
import * as turf from "@turf/turf";
import {
  THEMES,
  MAPBOX_OPACITY_PROPERTY,
  AUBM_TERRITORY_COORDINATES,
  API_URL,
} from "../constants";
import {
  groupBy,
  renderLayerInMapView,
  removeLayerFromMapView,
  createOverlayPolygon,
  getActiveVisibleLayersIds,
} from "../utils";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

export const MapContext = createContext({
  activeLayersNavTab: "MyLayers",
  showThemes: true,
  themesList: THEMES,
  selectedTheme: THEMES["decoupages_administratifs"],
  activeLayersList: [],
  mainMap: null,
  activeNavs: {
    primaryNav: null,
    secondaryNav: null,
  },
  sideBarVisibility: false,
  clickedFeatures: {},
  metadataDialog: {
    isOpen: false,
    layerLabel: "",
    layerMetadata: {},
  },
  overlayType: "input",
  overlayName: "",
  inputCoordinates: {
    X: undefined,
    Y: undefined,
  },
  inputCoordinatesList: [],
  inputOverlaysList: [],
  inputOverlaysEditingMode: false,
  currentInputOverlay: {},
  importOverlayFormat: "",
  importOverlayPath: "",
});

export const MapProvider = ({ children }) => {
  const [activeLayersNavTab, setActiveLayersNavTab] = useState("MyLayers");
  const [showThemes, setShowThemes] = useState(true);
  const [themesList, setThemesList] = useState(THEMES);
  const [selectedTheme, setSelectedTheme] = useState(
    THEMES["decoupages_administratifs"]
  );
  const [activeLayersList, setActiveLayersList] = useState([]);
  const [mainMap, setMainMap] = useState(null);

  const [activeNavs, setActiveNavs] = useState({
    primaryNav: null,
    secondaryNav: null,
  });
  const [sideBarVisibility, setSideBarVisibility] = useState(false);
  const [clickedFeatures, setClickedFeatures] = useState({});
  const [metadataDialog, setMetadataDialog] = useState({
    isOpen: false,
    layerLabel: "",
    layerMetadata: {},
  });

  const [overlayType, setOverlayType] = useState("input");
  const [overlayName, setOverlayName] = useState("");
  const [inputCoordinates, setInputCoordinates] = useState({
    X: undefined,
    Y: undefined,
  });
  const [inputCoordinatesList, setInputCoordinatesList] = useState([]);
  const [inputOverlaysList, setInputOverlaysList] = useState([]);
  const [inputOverlaysEditingMode, setInputOverlaysEditingMode] =
    useState(false);

  const [currentInputOverlay, setCurrentInputOverlay] = useState({});
  const [importOverlayFormat, setImportOverlayFormat] = useState("");
  const [importOverlayPath, setImportOverlayPath] = useState("");

  const OPACITY_PROPERTY = useMemo(() => MAPBOX_OPACITY_PROPERTY, []);

  //Handles info retrieval for clicked features
  useEffect(() => {
    if (mainMap) {
      //Gets Ids array of all visible layers
      const activeVisibleLayersIds =
        getActiveVisibleLayersIds(activeLayersList);

      const addPointerCursor = () => {
        mainMap.getCanvas().style.cursor = "pointer";
      };

      const restoreDefaultCursor = () => {
        mainMap.getCanvas().style.cursor = "";
      };

      //Gets properties and geometry values of clicked features
      const getFeaturesInfo = (e) => {
        const features = mainMap.queryRenderedFeatures(e.point, {
          layers: activeVisibleLayersIds,
        });

        if (features.length) {
          setClickedFeatures(
            groupBy(
              features.map(({ properties, geometry }) => ({
                ...properties,
                geometry,
              })),
              "Couche"
            )
          );
          setActiveNavs({ ...activeNavs, primaryNav: "Info" });
          setSideBarVisibility(true);
        } else {
          setClickedFeatures([]);
        }
      };

      //Registers events listeners after component mount or component update
      mainMap.on("mouseenter", activeVisibleLayersIds, addPointerCursor);
      mainMap.on("mouseleave", activeVisibleLayersIds, restoreDefaultCursor);
      mainMap.on("click", getFeaturesInfo);

      //Unregisters events listeners just before component unmount
      return () => {
        mainMap.off("mouseenter", activeVisibleLayersIds, addPointerCursor);
        mainMap.off("mouseleave", activeVisibleLayersIds, restoreDefaultCursor);
        mainMap.off("click", getFeaturesInfo);
      };
    }
  }, [mainMap, activeLayersList, activeNavs]);

  // Persists map layers and sources between basemaps
  useEffect(() => {
    if (mainMap) {
      const restoreActiveLayers = () => {
        //Adds Mapbox Digital Elevation Model to access Elevation information
        mainMap.addSource("mapbox-dem", {
          type: "raster-dem",
          url: "mapbox://mapbox.terrain-rgb",
          tileSize: 512,
          maxzoom: 2,
        });
        mainMap.setTerrain({ source: "mapbox-dem", exaggeration: 0 });

        //Retrieves all map layers previously added before basemaps change
        activeLayersList
          .slice()
          .reverse()
          .forEach(
            (activeLayerItem) =>
              renderLayerInMapView(mainMap, activeLayerItem, "persisting")
            /* ({
              sourcesDefs: { mainSource, secondarySource },
              layersDefs: { mainLayer, secondaryLayer },
              layerOpacity,
              isOpacityDisabled,
            }) => {
              secondarySource &&
                mainMap.addSource(secondarySource.sourceId, {
                  type: secondarySource.sourceType,
                  url: secondarySource.sourceUrl,
                });

              if (mainSource.sourceType === "geojson") {
                mainMap.addSource(mainSource.sourceId, {
                  type: mainSource.sourceType,
                  data: mainSource.sourceUrl,
                });
                secondaryLayer &&
                  mainMap.addLayer({
                    id: secondaryLayer.id,
                    type: secondaryLayer.styleType,
                    source: secondarySource
                      ? secondarySource.sourceId
                      : mainSource.sourceId,
                    paint: secondaryLayer.stylePaint,
                  });
                mainMap.addLayer({
                  id: mainLayer.id,
                  type: mainLayer.styleType,
                  source: mainSource.sourceId,
                  paint: {
                    ...mainLayer.stylePaint,
                    [OPACITY_PROPERTY[mainLayer.styleType]]: isOpacityDisabled
                      ? 0
                      : layerOpacity / 100,
                  },
                });
              } else {
                mainMap.addSource(mainSource.sourceId, {
                  type: mainSource.sourceType,
                  url: mainSource.sourceUrl,
                });
                secondaryLayer &&
                  mainMap.addLayer({
                    id: secondaryLayer.id,
                    type: secondaryLayer.styleType,
                    source: secondarySource
                      ? secondarySource.sourceId
                      : mainSource.sourceId,
                    "source-layer": secondarySource
                      ? secondarySource.sourceId
                      : mainSource.sourceId,
                    paint: secondaryLayer.stylePaint,
                  });
                mainMap.addLayer({
                  id: mainLayer.id,
                  type: mainLayer.styleType,
                  source: mainSource.sourceId,
                  "source-layer": mainSource.sourceId,
                  paint: {
                    ...mainLayer.stylePaint,
                    [OPACITY_PROPERTY[mainLayer.styleType]]: isOpacityDisabled
                      ? 0
                      : layerOpacity / 100,
                  },
                });
              }
            } */
          );
      };
      //Registers event listener after component mount or component update
      mainMap.on("style.load", restoreActiveLayers);

      //Unregisters event listener just before component unmount
      return () => {
        mainMap.off("style.load", restoreActiveLayers);
      };
    }
  }, [mainMap, activeLayersList, OPACITY_PROPERTY]);

  //Sets current selected theme
  const changeThemeSelection = (themeName) => {
    setSelectedTheme(themesList[themeName]);
  };

  //Handles the Z-axis order of displaying map layers
  const reorderLayer = (layerToMoveIdx, aboveLayerIdx) => {
    const {
      layersDefs: { mainLayer, secondaryLayer },
    } = activeLayersList[layerToMoveIdx];

    if (aboveLayerIdx === 0) {
      secondaryLayer && mainMap.moveLayer(secondaryLayer.id);
      mainMap.moveLayer(mainLayer.id);
    } else if (layerToMoveIdx < aboveLayerIdx) {
      activeLayersList[aboveLayerIdx].layersDefs.secondaryLayer
        ? mainMap.moveLayer(
            mainLayer.id,
            activeLayersList[aboveLayerIdx].layersDefs.secondaryLayer.id
          )
        : mainMap.moveLayer(
            mainLayer.id,
            activeLayersList[aboveLayerIdx].layersDefs.mainLayer.id
          );

      secondaryLayer && mainMap.moveLayer(secondaryLayer.id, mainLayer.id);
    } else {
      activeLayersList[aboveLayerIdx - 1].layersDefs.secondaryLayer
        ? mainMap.moveLayer(
            mainLayer.id,
            activeLayersList[aboveLayerIdx - 1].layersDefs.secondaryLayer.id
          )
        : mainMap.moveLayer(
            mainLayer.id,
            activeLayersList[aboveLayerIdx - 1].layersDefs.mainLayer.id
          );

      secondaryLayer && mainMap.moveLayer(secondaryLayer.id, mainLayer.id);
    }
  };

  //Handles check/unchecking layers inside Catalog
  const toggleLayerVisibility = (themeId, layerId) => {
    const updatedLayers = themesList[themeId].layers.map((layer) =>
      layer.id === layerId ? { ...layer, isChecked: !layer.isChecked } : layer
    );

    setThemesList({
      ...themesList,
      [themeId]: { ...themesList[themeId], layers: updatedLayers },
    });

    const clickedLayer = themesList[themeId].layers.filter(
      (layer) => layer.id === layerId
    );

    const {
      isChecked,
      sourcesDefs: { mainSource, secondarySource },
      layersDefs: { mainLayer, secondaryLayer },
    } = clickedLayer[0];

    if (!isChecked) {
      setActiveLayersList([
        {
          ...clickedLayer[0],
          showOptions: false,
          layerOpacity:
            mainLayer.stylePaint[OPACITY_PROPERTY[mainLayer.styleType]] * 100 ??
            100,
          isOpacityDisabled: false,
        },
        ...activeLayersList,
      ]);

      renderLayerInMapView(mainMap, clickedLayer[0]);

      /* secondarySource &&
        mainMap.addSource(secondarySource.sourceId, {
          type: secondarySource.sourceType,
          url: secondarySource.sourceUrl,
        });

      mainMap.addSource(mainSource.sourceId, {
        type: mainSource.sourceType,
        url: mainSource.sourceUrl,
      });

      secondaryLayer &&
        mainMap.addLayer({
          id: secondaryLayer.id,
          type: secondaryLayer.styleType,
          source: secondarySource
            ? secondarySource.sourceId
            : mainSource.sourceId,
          "source-layer": secondarySource
            ? secondarySource.sourceId
            : mainSource.sourceId,
          paint: secondaryLayer.stylePaint,
        });

      mainMap.addLayer({
        id: mainLayer.id,
        type: mainLayer.styleType,
        source: mainSource.sourceId,
        "source-layer": mainSource.sourceId,
        paint: mainLayer.stylePaint,
      }); */
    } else {
      setActiveLayersList(
        activeLayersList.filter((layer) => layer.id !== layerId)
      );

      removeLayerFromMapView(mainMap, clickedLayer[0]);

      /* secondaryLayer && mainMap.removeLayer(secondaryLayer.id);
      mainMap.removeLayer(mainLayer.id);
      secondarySource && mainMap.removeSource(secondarySource.sourceId);
      mainMap.removeSource(mainSource.sourceId); */
    }
  };

  //Removes the specified layer from the map and the list of active layers
  const deleteLayer = (layerId, layerSourceType) => {
    let clickedThemeId;
    let clickedLayers;

    if (layerSourceType !== "geojson") {
      for (let theme in themesList) {
        if (themesList[theme].layers) {
          clickedLayers = themesList[theme].layers.filter(
            (layer) => layer.id === layerId
          );

          if (clickedLayers.length > 0) {
            clickedThemeId = theme;
            break;
          }
        }
      }

      const updatedLayers = themesList[clickedThemeId].layers.map((layer) =>
        layer.id === layerId ? { ...layer, isChecked: false } : layer
      );

      setThemesList({
        ...themesList,
        [clickedThemeId]: {
          ...themesList[clickedThemeId],
          layers: updatedLayers,
        },
      });
    } else {
      clickedLayers = activeLayersList.filter(
        (activeLayer) => activeLayer.id === layerId
      );
    }

    const {
      sourcesDefs: { mainSource, secondarySource },
      layersDefs: { mainLayer, secondaryLayer },
    } = clickedLayers[0];

    removeLayerFromMapView(mainMap, clickedLayers[0]);

    /* secondaryLayer && mainMap.removeLayer(secondaryLayer.id);
    mainMap.removeLayer(mainLayer.id);
    secondarySource && mainMap.removeSource(secondarySource.sourceId);
    mainMap.removeSource(mainSource.sourceId); */

    setActiveLayersList(
      activeLayersList.filter((layer) => layer.id !== layerId)
    );
  };

  //Toggles layer options visibilty for the specified layer
  const toggleLayerOptionsVisibility = (layerId) => {
    setActiveLayersList(
      activeLayersList.map((activeLayer) =>
        activeLayer.id === layerId
          ? { ...activeLayer, showOptions: !activeLayer.showOptions }
          : { ...activeLayer, showOptions: false }
      )
    );
  };

  //Handles the change of opacity value for the specified layer
  const handeLayerOpacity = (layerId, newOpacity) => {
    setActiveLayersList(
      activeLayersList.map((activeLayer) => {
        const {
          layersDefs: { mainLayer },
        } = activeLayer;

        if (activeLayer.id === layerId) {
          mainMap.setPaintProperty(
            mainLayer.id,
            OPACITY_PROPERTY[mainLayer.styleType],
            newOpacity / 100
          );

          return {
            ...activeLayer,
            layerOpacity: newOpacity,
            isOpacityDisabled: Boolean(newOpacity / 100 === 0),
          };
        } else {
          return activeLayer;
        }
      })
    );
  };

  //Handles opacity toggling (show/hide) of the specified layer
  const toggleLayerOpacityHandler = (layerId) => {
    setActiveLayersList(
      activeLayersList.map((activeLayer) => {
        const {
          layersDefs: { mainLayer },
        } = activeLayer;

        if (activeLayer.id === layerId) {
          if (!activeLayer.isOpacityDisabled) {
            mainMap.setPaintProperty(
              mainLayer.id,
              OPACITY_PROPERTY[mainLayer.styleType],
              0
            );
            return {
              ...activeLayer,
              isOpacityDisabled: !activeLayer.isOpacityDisabled,
            };
          } else if (activeLayer.layerOpacity === 0) {
            mainMap.setPaintProperty(
              mainLayer.id,
              OPACITY_PROPERTY[mainLayer.styleType],
              1
            );
            return {
              ...activeLayer,
              layerOpacity: 100,
              isOpacityDisabled: !activeLayer.isOpacityDisabled,
            };
          } else {
            mainMap.setPaintProperty(
              mainLayer.id,
              OPACITY_PROPERTY[mainLayer.styleType],
              activeLayer.layerOpacity / 100
            );
            return {
              ...activeLayer,
              isOpacityDisabled: !activeLayer.isOpacityDisabled,
            };
          }
        } else {
          return activeLayer;
        }
      })
    );
  };

  //Gets the value of MAPBOX map object
  const initializeMap = (mapObj) => {
    if (mapObj !== null) setMainMap(mapObj);
  };

  //Handles Footer behavior
  const handleFooterNavs = (navName) => {
    switch (navName) {
      case "Drawing":
        if (navName !== activeNavs.secondaryNav) {
          setActiveNavs({ primaryNav: "Overlays", secondaryNav: navName });
          setSideBarVisibility(true);
        } else {
          setActiveNavs({ ...activeNavs, secondaryNav: null });
        }
        break;
      case "Layers":
      case "Overlays":
      case "Info":
      case "Legend":
        if (navName !== activeNavs.primaryNav) {
          setActiveNavs({ ...activeNavs, primaryNav: navName });
          setSideBarVisibility(true);
        } else {
          setActiveNavs({ ...activeNavs, primaryNav: null });
          setSideBarVisibility(false);
        }
        break;
      default:
        if (navName !== activeNavs.secondaryNav) {
          setActiveNavs({ ...activeNavs, secondaryNav: navName });
        } else {
          setActiveNavs({ ...activeNavs, secondaryNav: null });
        }
        break;
    }
  };

  //Zooms to feature extent
  const zoomToFeatureExtent = ({ type, coordinates }) => {
    if (mainMap) {
      const geometryCoordinates =
        type === "Point" ? coordinates : coordinates[0];

      if (type === "Polygon") {
        const bounds = new mapboxgl.LngLatBounds(
          geometryCoordinates[0],
          geometryCoordinates[0]
        );

        for (const coord of geometryCoordinates) {
          bounds.extend(coord);
        }

        mainMap.fitBounds(bounds, {
          padding: 100,
        });
      } else {
        mainMap.flyTo({
          center: coordinates,
          zoom: 18,
          easing(t) {
            return 1 - Math.pow(1 - t, 3);
          },
        });
      }
    }
  };

  //Handles the change of overlay type between inputing coordines and importing a file
  const handleOverlayTypeChange = () => {
    overlayType === "input"
      ? setOverlayType("import")
      : setOverlayType("input");
  };

  //Handles (X,Y) coordinates typing
  const handleCoordinateChange = (coordinateAxis, newValue) => {
    setInputCoordinates({
      ...inputCoordinates,
      [coordinateAxis]: newValue !== "" ? parseFloat(newValue) : "",
    });
  };

  //Adds inputed coordinates to the list of coordinates
  const handleInputCoordinatesListAdd = () => {
    try {
      const indenticalPointsToInput = inputCoordinatesList.filter((item) =>
        turf.booleanEqual(
          turf.point(item),
          turf.point([inputCoordinates.X, inputCoordinates.Y])
        )
      );

      if (indenticalPointsToInput.length > 0) {
        throw new Error("Cette paire de coordonnées a déjà été saisie!");
      }

      setInputCoordinatesList([
        ...inputCoordinatesList,
        [inputCoordinates.X, inputCoordinates.Y],
      ]);
      setInputCoordinates({ X: undefined, Y: undefined });
    } catch ({ message }) {
      toast.error(message);
    }
  };

  //Deletes the specified coordinates from the list of coordinates
  const handleInputCoordinatesListDelete = (index) => {
    setInputCoordinatesList(
      inputCoordinatesList.filter((item, id) => id !== index)
    );
  };

  //Handles the values update for the specified coordinates
  const handleInputCoordinatesListUpdate = (newInputCoordinates) => {
    setInputCoordinatesList(
      inputCoordinatesList.map((item, index) =>
        index === newInputCoordinates.rowId
          ? [
              parseFloat(newInputCoordinates.X),
              parseFloat(newInputCoordinates.Y),
            ]
          : item
      )
    );
  };

  //Adds input Overlay to the map and the list of active layers
  const handleInputOverlayAddUpdate = () => {
    try {
      /* const wgs84InputCoordinatesList = inputCoordinatesList.map(
        (coordinatesItem) =>
          proj4(PROJ_NORD_MAROC_ZONE_I).inverse(coordinatesItem)
      );

      const overlayArea =
        Math.round(
          turf.area(
            turf.polygon([
              [...wgs84InputCoordinatesList, wgs84InputCoordinatesList[0]],
            ])
          ) * 100
        ) / 100;

      const AUBM_territory = {
        ...turf.polygon(AUBM_TERRITORY_COORDINATES),
      };

      const overlayGeoJSON = {
        ...turf.polygon(
          [[...wgs84InputCoordinatesList, wgs84InputCoordinatesList[0]]],
          {
            Couche: "Délimitation",
            Intitulé: overlayName,
            Surface:
              overlayArea > Math.pow(10, 4)
                ? `${overlayArea} ha`
                : `${overlayArea} m²`,
          }
        ),
      }; */

      const AUBM_Territory_Polygon = createOverlayPolygon(
        AUBM_TERRITORY_COORDINATES
      );

      //const AUBM_territory = createOverlayPolygon(AUBM_TERRITORY_COORDINATES);
      const overlayGeoJSON = createOverlayPolygon(
        inputCoordinatesList,
        overlayName,
        true
      );

      if (
        !turf.booleanWithin(overlayGeoJSON, AUBM_Territory_Polygon) &&
        !turf.booleanIntersects(overlayGeoJSON, AUBM_Territory_Polygon)
      ) {
        throw new Error(
          "Cette délimitation se situe complètement à l'extérieur du ressort territorial de l'AUBM"
        );
      }

      const unkinkedPolygon = turf.unkinkPolygon(overlayGeoJSON);

      if (unkinkedPolygon.features.length > 1) {
        throw new Error(
          "Cette délimitation contient au moins une auto-intersection!"
        );
      }

      const overLayerId = uuidv4();

      const overLayer = {
        id: overLayerId,
        title: overlayName,
        metadata: {
          Description: "-",
          Auteur: "-",
          "Créé le": "-",
          "Publié le": "-",
          "Dernière mise à jour": "-",
          "Fréquence de mise à jour": "-",
          Contact: "-",
        },
        isChecked: true,
        sourcesDefs: {
          mainSource: {
            sourceType: "geojson",
            sourceId: overLayerId,
            sourceUrl: overlayGeoJSON,
          },
          secondarySource: null,
        },
        layersDefs: {
          mainLayer: {
            id: `${overLayerId}_line`,
            styleType: "line",
            stylePaint: {
              "line-width": 3,
              "line-color": "#ff0000",
              "line-opacity": 1,
            },
          },
          secondaryLayer: {
            id: `${overLayerId}_fill`,
            styleType: "fill",
            stylePaint: {
              "fill-color": "#ff0000",
              "fill-opacity": 0,
            },
          },
        },
        showOptions: false,
        layerOpacity: 100,
        isOpacityDisabled: false,
      };

      const identicalCoordinates = inputOverlaysList.filter(
        (inputOverlayItem) => {
          /* const wgs84InputOverlayItem = inputOverlayItem.coordinatesList.map(
            (coordinatesItem) =>
              proj4(PROJ_NORD_MAROC_ZONE_I).inverse(coordinatesItem)
          );

          const currentOverlayGeoJSON = {
            ...turf.polygon([
              [...wgs84InputOverlayItem, wgs84InputOverlayItem[0]],
            ]),
          }; */

          const currentOverlayGeoJSON = {
            ...createOverlayPolygon(inputOverlayItem.coordinatesList),
          };

          return turf.booleanEqual(currentOverlayGeoJSON, {
            ...overlayGeoJSON,
            properties: {},
          });
        }
      );

      if (identicalCoordinates.length > 0) {
        throw new Error(
          `Une délimitation avec les mêmes coordonnées a été déjà créée!`
        );
      }

      const {
        sourcesDefs: { mainSource },
        layersDefs: { mainLayer, secondaryLayer },
      } = overLayer;

      if (inputOverlaysEditingMode) {
        /* const currentWgs84InputCoordinatesList =
          currentInputOverlay.coordinatesList.map((coordinatesItem) =>
            proj4(PROJ_NORD_MAROC_ZONE_I).inverse(coordinatesItem)
          );

        const currentOverlayGeoJSON = {
          ...turf.polygon([
            [
              ...currentWgs84InputCoordinatesList,
              currentWgs84InputCoordinatesList[0],
            ],
          ]),
        }; */

        const currentOverlayGeoJSON = {
          ...createOverlayPolygon(currentInputOverlay.coordinatesList),
        };

        if (
          currentInputOverlay.name === overlayName &&
          turf.booleanEqual(
            {
              ...overlayGeoJSON,
              properties: {},
            },
            currentOverlayGeoJSON
          )
        )
          return;

        overLayer.id = overLayer.sourcesDefs.mainSource.sourceId =
          currentInputOverlay.id;
        overLayer.layersDefs.mainLayer.id = `${currentInputOverlay.id}_line`;
        overLayer.layersDefs.secondaryLayer.id = `${currentInputOverlay.id}_fill`;

        //Replace previous source and layers
        removeLayerFromMapView(mainMap, overLayer);
        /* secondaryLayer && mainMap.removeLayer(secondaryLayer.id);
        mainMap.removeLayer(mainLayer.id);
        mainMap.removeSource(mainSource.sourceId); */

        setActiveLayersList(
          activeLayersList.map((activeLayerItem) => {
            if (activeLayerItem.id === currentInputOverlay.id) {
              overLayer.showOptions = activeLayerItem.showOptions;
              overLayer.layerOpacity = activeLayerItem.layerOpacity;
              overLayer.isOpacityDisabled = activeLayerItem.isOpacityDisabled;

              return {
                ...activeLayerItem,
                ...overLayer,
              };
            } else {
              return activeLayerItem;
            }
          })
        );

        //Update Overlay coordinates list

        setInputOverlaysList(
          inputOverlaysList.map((inputOverlayItem) =>
            inputOverlayItem.id === currentInputOverlay.id
              ? {
                  ...inputOverlayItem,
                  name: overlayName,
                  coordinatesList: inputCoordinatesList,
                }
              : inputOverlayItem
          )
        );
      } else {
        const identicalOverlayName = inputOverlaysList.filter(
          (inputOverlayItem) => inputOverlayItem.name === overlayName
        );

        if (identicalOverlayName.length > 0) {
          throw new Error(
            `Une délimitation avec ce nom "${overlayName}" a été déjà créée!`
          );
        }

        //turf.booleanEqual(noPropertiesOverlayGeoJSON, currentOverlayGeoJSON)

        setActiveLayersList([
          {
            ...overLayer,
            showOptions: false,
            layerOpacity:
              mainLayer.stylePaint[OPACITY_PROPERTY[mainLayer.styleType]] *
                100 ?? 100,
            isOpacityDisabled: false,
          },
          ...activeLayersList,
        ]);

        //Store Overlay coordinates list for potenial edits requests later

        setInputOverlaysList([
          ...inputOverlaysList,
          {
            id: overLayer.id,
            name: overlayName,
            coordinatesList: inputCoordinatesList,
          },
        ]);
      }

      renderLayerInMapView(mainMap, overLayer, "persisting");

      /* mainMap.addSource(mainSource.sourceId, {
        type: mainSource.sourceType,
        data: mainSource.sourceUrl,
      });

      secondaryLayer &&
        mainMap.addLayer({
          id: secondaryLayer.id,
          type: secondaryLayer.styleType,
          source: mainSource.sourceId,
          paint: secondaryLayer.stylePaint,
        });

      mainMap.addLayer({
        id: mainLayer.id,
        type: mainLayer.styleType,
        source: mainSource.sourceId,
        paint: {
          ...mainLayer.stylePaint,
          [OPACITY_PROPERTY[mainLayer.styleType]]: overLayer.isOpacityDisabled
            ? 0
            : overLayer.layerOpacity / 100,
        },
      }); */

      //Zoom to extent and Clear Overlay inputs and activate "MyLayers" tab
      zoomToFeatureExtent(overlayGeoJSON.geometry);
      setOverlayName("");
      setInputCoordinatesList([]);
      setActiveNavs({ ...activeNavs, primaryNav: "Layers" });
      setActiveLayersNavTab("MyLayers");

      //Disable editing mode if it's active
      inputOverlaysEditingMode && setInputOverlaysEditingMode(false);
    } catch ({ message }) {
      /*   message.includes(
        "Each LinearRing of a Polygon must have 4 or more Positions."
      ) && toast.error("Veuillez saisir 3 points au minimum!"); */
      console.log(message);
      toast.error(message);
    }
  };

  //Activate editing mode for an input overlay
  const handleInputOverlayEdit = (overLayerToEditId) => {
    const overLayerToEdit = inputOverlaysList.filter(
      (inputOverlayItem) => inputOverlayItem.id === overLayerToEditId
    )[0];

    setInputOverlaysEditingMode(true);
    setActiveNavs({ ...activeNavs, primaryNav: "Overlays" });
    setCurrentInputOverlay(overLayerToEdit);
    setOverlayName(overLayerToEdit.name);
    setInputCoordinatesList(overLayerToEdit.coordinatesList);
  };

  //Cancels editing mode for an input overlay
  const handleInputOverlayEditCancel = () => {
    setOverlayName("");
    setInputCoordinatesList([]);
    setActiveNavs({ ...activeNavs, primaryNav: "Layers" });
    setActiveLayersNavTab("MyLayers");
    setInputOverlaysEditingMode(false);
  };

  const handleImportOverlayAdd = async () => {
    console.log(importOverlayFormat);
    console.log(importOverlayPath);

    if (importOverlayPath.split(".").pop() !== importOverlayFormat) {
      toast.error("Le fichier choisi ne correspond pas au format sélectionné");
    } else {
      console.log("Import du fichier en cours...");
    }
    /* const response = await fetch(`${API_URL}/overlay`);
    const data = await response.json();
    console.log(data); */
  };

  const value = {
    activeLayersNavTab,
    setActiveLayersNavTab,
    showThemes,
    setShowThemes,
    themesList,
    selectedTheme,
    changeThemeSelection,
    toggleLayerVisibility,
    deleteLayer,
    activeLayersList,
    setActiveLayersList,
    toggleLayerOptionsVisibility,
    handeLayerOpacity,
    toggleLayerOpacityHandler,
    mainMap,
    initializeMap,
    activeNavs,
    setActiveNavs,
    sideBarVisibility,
    setSideBarVisibility,
    handleFooterNavs,
    reorderLayer,
    clickedFeatures,
    zoomToFeatureExtent,
    metadataDialog,
    setMetadataDialog,
    overlayType,
    handleOverlayTypeChange,
    overlayName,
    setOverlayName,
    inputCoordinates,
    setInputCoordinates,
    handleCoordinateChange,
    inputCoordinatesList,
    handleInputCoordinatesListAdd,
    handleInputCoordinatesListDelete,
    handleInputCoordinatesListUpdate,
    handleInputOverlayAddUpdate,
    inputOverlaysList,
    handleInputOverlayEdit,
    inputOverlaysEditingMode,
    handleInputOverlayEditCancel,
    handleImportOverlayAdd,
    importOverlayFormat,
    setImportOverlayFormat,
    importOverlayPath,
    setImportOverlayPath,
  };

  return (
    <MapContext.Provider value={value}>
      <ThemeProvider theme={selectedTheme}>{children}</ThemeProvider>
    </MapContext.Provider>
  );
};
