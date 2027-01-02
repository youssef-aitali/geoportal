import { ThemeItem, ThemesListContainer } from "./ThemesList.styles";

const ThemesList = ({ handleThemeSelection }) => {
  return (
    <ThemesListContainer>
      <ul>
        <ThemeItem
          $themeName="decoupages_administratifs"
          onClick={() => handleThemeSelection("decoupages_administratifs")}
        >
          Découpages administratifs
        </ThemeItem>
        <ThemeItem
          $themeName="etudes_planification"
          onClick={() => handleThemeSelection("etudes_planification")}
        >
          Etudes de planification
        </ThemeItem>
        <ThemeItem
          $themeName="gestion_urbaine"
          onClick={() => handleThemeSelection("gestion_urbaine")}
        >
          Gestion urbaine
        </ThemeItem>
        <ThemeItem
          $themeName="affaires_juridiques_foncieres"
          onClick={() => handleThemeSelection("affaires_juridiques_foncieres")}
        >
          Affaires juridiques et foncières
        </ThemeItem>
      </ul>
    </ThemesListContainer>
  );
};

export default ThemesList;
