import proj4 from "proj4";
import { PROJ_NORD_MAROC_ZONE_I } from "../../../constants";
import "./CursorCoordinates.scss";

class CursorCoordinatesControl {
  onAdd(map) {
    this._map = map;
    this._container = document.createElement("div");
    this._container.className = "mapboxgl-ctrl coordinates-container";

    let toCoordinates;
    this._map.on("mousemove", (e) => {
      let elevation = Math.floor(
        // Do not use terrain exaggeration to get actual meter values
        this._map.queryTerrainElevation([e.lngLat.lng, e.lngLat.lat], {
          exaggerated: false,
        })
      );

      toCoordinates = proj4(PROJ_NORD_MAROC_ZONE_I, [
        e.lngLat.lng,
        e.lngLat.lat,
      ]).map((coordinate) => coordinate.toFixed(2));

      this._container.innerHTML = `<div>
        <strong>X:</strong> ${toCoordinates[0]} m | 
        <strong>Y: </strong> ${toCoordinates[1]} m 
      </div>
      <div>
        <strong>Elevation: </strong>${elevation} m
      </div>`;
    });

    return this._container;
  }

  onRemove() {
    this._container.parentNode.removeChild(this._container);
    this._map = undefined;
  }
}

export default CursorCoordinatesControl;
