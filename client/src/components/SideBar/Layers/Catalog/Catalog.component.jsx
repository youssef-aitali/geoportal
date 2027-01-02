import { useContext } from "react";

import ThemesList from "./ThemesList/ThemesList.component";
import {
  CatalogContainer,
  ThemeSelector,
  ThemeSelectorIcon,
  CatalogBody,
} from "./Catalog.styles";

import { MapContext } from "../../../../contexts/map.context";
import LayersTree from "./LayersTree/LayersTree.component";

const Catalog = () => {
  const { showThemes, setShowThemes, selectedTheme, changeThemeSelection } =
    useContext(MapContext);

  const handleThemeSelection = (themeName) => {
    if (themeName !== selectedTheme.id) {
      changeThemeSelection(themeName);
    }
    setShowThemes(!showThemes);
  };

  return (
    <CatalogContainer>
      <ThemeSelector onClick={() => setShowThemes(!showThemes)}>
        <span>THEME: {selectedTheme.label.toUpperCase()}</span>
        <ThemeSelectorIcon>
          <span>CHANGER</span>
          <table>
            <tbody>
              <tr>
                <td style={{ backgroundColor: "#2980b9" }}></td>
                <td style={{ backgroundColor: "#f39c12" }}></td>
                <td style={{ backgroundColor: "#e74c3c" }}></td>
                <td style={{ backgroundColor: "#03a2ac" }}></td>
              </tr>
              <tr>
                <td style={{ backgroundColor: "#51976e" }}></td>
                <td style={{ backgroundColor: "#879c31" }}></td>
                <td style={{ backgroundColor: "#be8541" }}></td>
                <td style={{ backgroundColor: "#d10074" }}></td>
              </tr>
            </tbody>
          </table>
        </ThemeSelectorIcon>
      </ThemeSelector>
      <CatalogBody>
        {showThemes ? (
          <ThemesList handleThemeSelection={handleThemeSelection} />
        ) : (
          <LayersTree treeData={selectedTheme} />
        )}
      </CatalogBody>
    </CatalogContainer>
  );
};

export default Catalog;
