import { useContext } from "react";
import {
  ExportFormatContainer,
  FooterContainer,
  FooterGroup,
  LayoutScaleContainer,
  LegendCheckboxContainer,
  NavItem,
  PrintingContainer,
  TextIconContainer,
  ToolsContainer,
} from "./Footer.styles";
import { MapContext } from "../../contexts/map.context";

const Footer = () => {
  const { activeNavs, handleFooterNavs } = useContext(MapContext);

  const handleNavClick = (navName) => {
    handleFooterNavs(navName);
  };

  return (
    <FooterContainer>
      <FooterGroup>
        <NavItem $isactive={activeNavs.primaryNav === "Layers"}>
          <TextIconContainer onClick={() => handleNavClick("Layers")}>
            <i className="fg-layers fg-lg"></i>
            <span>Couches</span>
          </TextIconContainer>
        </NavItem>
        <NavItem $isactive={activeNavs.primaryNav === "Overlays"}>
          <TextIconContainer onClick={() => handleNavClick("Overlays")}>
            <i className="fg-intersection fg-lg"></i>
            <span>Superpositions</span>
          </TextIconContainer>
        </NavItem>
        <NavItem $isactive={activeNavs.primaryNav === "Info"}>
          <TextIconContainer onClick={() => handleNavClick("Info")}>
            <i className="fg-poi-info fg-lg"></i>
            <span>Infos</span>
          </TextIconContainer>
        </NavItem>
        <NavItem $isactive={activeNavs.primaryNav === "Legend"}>
          <TextIconContainer onClick={() => handleNavClick("Legend")}>
            <i className="fg-map-legend fg-lg"></i>
            <span>Légende</span>
          </TextIconContainer>
        </NavItem>
      </FooterGroup>
      <FooterGroup>
        <NavItem $isactive={activeNavs.secondaryNav === "Drawing"}>
          <TextIconContainer onClick={() => handleNavClick("Drawing")}>
            <i className="fg-modify-poly fg-lg"></i>
            <span>Dessiner</span>
          </TextIconContainer>
          {activeNavs.secondaryNav === "Drawing" && (
            <ToolsContainer>
              <li>Point</li>
              <li>Etiquette</li>
              <li>Ligne</li>
              <li>Polygone</li>
              <li>Circle</li>
            </ToolsContainer>
          )}
        </NavItem>
        <NavItem $isactive={activeNavs.secondaryNav === "Measuring"}>
          <TextIconContainer onClick={() => handleNavClick("Measuring")}>
            <i className="fg-measure fg-lg"></i>
            <span>Mesurer</span>
          </TextIconContainer>
          {activeNavs.secondaryNav === "Measuring" && (
            <ToolsContainer>
              <li>Longueur</li>
              <li>Surface</li>
              <li>Profil</li>
              <li>Initialiser</li>
            </ToolsContainer>
          )}
        </NavItem>
        <NavItem $isactive={activeNavs.secondaryNav === "Printing"}>
          <TextIconContainer onClick={() => handleNavClick("Printing")}>
            <i className="fg-map-print fg-lg"></i>
            <span>Imprimer</span>
          </TextIconContainer>
          {activeNavs.secondaryNav === "Printing" && (
            <PrintingContainer>
              <input
                type="text"
                id="title"
                name="print-title"
                placeholder="Titre"
              />
              <LegendCheckboxContainer>
                <input type="checkbox" id="include-legend" name="legend" />
                <label htmlFor="include-legend">Avec légende</label>
              </LegendCheckboxContainer>
              <LayoutScaleContainer>
                <select id="layout-select">
                  <option value="a4-paysage">A4 paysage</option>
                  <option value="a4-portrait">A4 portrait</option>
                  <option value="a3-paysage">A3 paysage</option>
                  <option value="a3-portrait">A3 portrait</option>
                  <option value="a2-paysage">A2 paysage</option>
                  <option value="a2-portrait">A2 portrait</option>
                  <option value="a1-paysage">A1 paysage</option>
                  <option value="a1-portrait">A1 portrait</option>
                  <option value="a0-paysage">A0 paysage</option>
                  <option value="a0-portrait">A0 portrait</option>
                </select>
                <select id="scale-select">
                  <option value="400000">1:400 000</option>
                  <option value="250000">1:250 000</option>
                  <option value="200000">1:200 000</option>
                  <option value="125000">1:125 000</option>
                  <option value="100000">1:100 000</option>
                  <option value="80000">1:80 000</option>
                  <option value="50000">1:50 000</option>
                  <option value="25000">1:25 000</option>
                  <option value="20000">1:20 000</option>
                  <option value="15000">1:15 000</option>
                  <option value="10000">1:10 000</option>
                  <option value="5000">1:5000</option>
                  <option value="2500">1:2500</option>
                  <option value="1500">1:1500</option>
                </select>
              </LayoutScaleContainer>
              <ExportFormatContainer>
                <button>PNG</button>
                <button>PDF</button>
              </ExportFormatContainer>
            </PrintingContainer>
          )}
        </NavItem>
      </FooterGroup>
      <FooterGroup>Guide d'utilisation</FooterGroup>
    </FooterContainer>
  );
};

export default Footer;
