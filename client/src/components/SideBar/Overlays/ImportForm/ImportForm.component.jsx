import { useContext, useState } from "react";

import { ImportFormContainer } from "./ImportForm.styles";
import { MapContext } from "../../../../contexts/map.context";

const ImportForm = () => {
  const {
    overlayName,
    setOverlayName,
    importOverlayFormat,
    setImportOverlayFormat,
    importOverlayPath,
    setImportOverlayPath,
  } = useContext(MapContext);

  return (
    <ImportFormContainer>
      <table>
        <tbody>
          <tr>
            <td>
              <label htmlFor="layer-title">Nom de la couche</label>
            </td>
            <td style={{ paddingLeft: "10px" }}>
              <input
                type="text"
                id="layer-title"
                name="layer-title"
                placeholder="Nom de la couche"
                value={overlayName}
                onChange={(e) => setOverlayName(e.target.value)}
                required
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="format-select">Format</label>
            </td>
            <td style={{ paddingLeft: "10px" }}>
              <select
                id="format-select"
                name="format-select"
                value={importOverlayFormat}
                onChange={(e) => setImportOverlayFormat(e.target.value)}
                required
              >
                <option value="">Choisir une format</option>
                <option value="zip">Shapefile (ZIP)</option>
                <option value="geojson">GeoJSON</option>
                <option value="csv">CSV</option>
                <option value="dxf">DXF</option>
                <option value="kml">KML</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="file-browser">Fichier local</label>
            </td>
            <td style={{ paddingLeft: "10px" }}>
              <input
                type="file"
                id="file-browser"
                name="file"
                accept={`.${importOverlayFormat}`}
                value={importOverlayPath}
                onChange={(e) => setImportOverlayPath(e.target.value)}
              />
            </td>
          </tr>
        </tbody>
      </table>
    </ImportFormContainer>
  );
};

export default ImportForm;
