import * as turf from "@turf/turf";
import proj4 from "proj4";
import { PROJ_NORD_MAROC_ZONE_I } from "../constants";

export const getActiveVisibleLayersIds = (activeLayersList) => {
  return activeLayersList
    .filter((activeLayer) => !activeLayer.isOpacityDisabled)
    .map(
      ({
        sourcesDefs: {
          mainSource: { sourceType },
        },
        layersDefs: { mainLayer, secondaryLayer },
      }) => {
        if (sourceType === "raster") {
          return secondaryLayer.id;
        } else {
          return mainLayer.styleType === "fill" ||
            mainLayer.styleType === "circle"
            ? mainLayer.id
            : secondaryLayer.id;
        }
      }
    );
};

/*Groups an array of objects, using the key, into a single object
 Example: grouping using "color" key 
 - Input :
const person = [
    {
      name: 'Jim',
      color: 'blue',
      age: 22,
    },
    {
      name: 'Sam',
      color: 'blue',
      age: 33,
    },
    {
      name: 'Eddie',
      color: 'green',
      age: 77,
    },
  ];

  - Result : 

  {
    "blue": [
      {
        "name": "Jim",
        "color": "blue",
        "age": 22
      },
      {
        "name": "Sam",
        "color": "blue",
        "age": 33
      }
    ],
    "green": [
      {
        "name": "Eddie",
        "color": "green",
        "age": 77
      }
    ]
  }
*/
export const groupBy = (array, key) => {
  return array.reduce((result, currentValue) => {
    // If an array already present for key, push it to the array. Else create an array and push the object
    (result[currentValue[key]] = result[currentValue[key]] || []).push(
      currentValue
    );
    return result;
  }, {});
};

//Adding and persisting a layer in the map
export const renderLayerInMapView = (
  mapObject,
  layerProperties,
  renderType = "adding"
) => {
  //Extracting all the necessary properties to add Layer to map
  const {
    sourcesDefs: { mainSource, secondarySource },
    layersDefs: { mainLayer, secondaryLayer },
    /*    isOpacityDisabled,
    layerOpacity, */
  } = layerProperties;

  //Adding secondary source if it exists
  secondarySource &&
    mapObject.addSource(secondarySource.sourceId, {
      type: secondarySource.sourceType,
      url: secondarySource.sourceUrl,
    });

  if (mainSource.sourceType === "geojson") {
    //Adding geojson main source
    mapObject.addSource(mainSource.sourceId, {
      type: mainSource.sourceType,
      data: mainSource.sourceUrl,
    });

    //Adding geojson secondary layer if it exists
    secondaryLayer &&
      mapObject.addLayer({
        id: secondaryLayer.id,
        type: secondaryLayer.styleType,
        source: secondarySource
          ? secondarySource.sourceId
          : mainSource.sourceId,
        paint: secondaryLayer.stylePaint,
      });

    //Adding geojson main layer
    mapObject.addLayer({
      id: mainLayer.id,
      type: mainLayer.styleType,
      source: mainSource.sourceId,
      paint: {
        ...mainLayer.stylePaint,
        [`${mainLayer.styleType}-opacity`]: layerProperties.isOpacityDisabled
          ? 0
          : layerProperties.layerOpacity / 100,
      },
    });
  } else {
    //Adding main source
    mapObject.addSource(mainSource.sourceId, {
      type: mainSource.sourceType,
      url: mainSource.sourceUrl,
    });

    //Adding secondary layer
    secondaryLayer &&
      mapObject.addLayer({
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

    //Adding main layer
    renderType === "adding"
      ? mapObject.addLayer({
          id: mainLayer.id,
          type: mainLayer.styleType,
          source: mainSource.sourceId,
          "source-layer": mainSource.sourceId,
          paint: mainLayer.stylePaint,
        })
      : mapObject.addLayer({
          id: mainLayer.id,
          type: mainLayer.styleType,
          source: mainSource.sourceId,
          "source-layer": mainSource.sourceId,
          paint: {
            ...mainLayer.stylePaint,
            [`${mainLayer.styleType}-opacity`]:
              layerProperties.isOpacityDisabled
                ? 0
                : layerProperties.layerOpacity / 100,
          },
        });
  }
};

//Removing a layer from the map
export const removeLayerFromMapView = (mapObject, layerProperties) => {
  const {
    sourcesDefs: { mainSource, secondarySource },
    layersDefs: { mainLayer, secondaryLayer },
    /*    isOpacityDisabled,
    layerOpacity, */
  } = layerProperties;

  secondaryLayer && mapObject.removeLayer(secondaryLayer.id);
  mapObject.removeLayer(mainLayer.id);
  secondarySource && mapObject.removeSource(secondarySource.sourceId);
  mapObject.removeSource(mainSource.sourceId);
};

const formatAreaDigits = (area) => {
  let areaString = area.toString().split(".");
  if (areaString[0].length >= 5) {
    areaString[0] = areaString[0].replace(/(\d)(?=(\d{3})+$)/g, "$1 ");
  }
  if (areaString[1] && areaString[1].length >= 5) {
    areaString[1] = areaString[1].replace(/(\d{3})/g, "$1 ");
  }
  return areaString.join(".");
};

//Create GeoJSON Polygon from list of coordinates
export const createOverlayPolygon = (
  coordinatesList,
  overlayName = "",
  includeArea = false
) => {
  const wgs84InputCoordinatesList = coordinatesList.map((coordinatesItem) =>
    proj4(PROJ_NORD_MAROC_ZONE_I).inverse(coordinatesItem)
  );

  if (!includeArea) {
    return turf.polygon([
      [...wgs84InputCoordinatesList, wgs84InputCoordinatesList[0]],
    ]);
  } else {
    const overlayArea =
      Math.round(
        turf.area(
          turf.polygon([
            [...wgs84InputCoordinatesList, wgs84InputCoordinatesList[0]],
          ])
        ) * 100
      ) / 100;

    return turf.polygon(
      [[...wgs84InputCoordinatesList, wgs84InputCoordinatesList[0]]],
      {
        Couche: "Délimitation",
        Intitulé: overlayName,
        Surface:
          overlayArea > Math.pow(10, 4)
            ? `${formatAreaDigits(
                Math.round((overlayArea / Math.pow(10, 4)) * 100) / 100
              )} ha`
            : `${formatAreaDigits(overlayArea)} m²`,
      }
    );
  }
};
