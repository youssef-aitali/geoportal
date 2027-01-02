import styled from "styled-components";
import { THEMES } from "../../../../../constants";

export const ThemesListContainer = styled.div`
  ul {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    padding: 0;
    margin: 0;
  }
`;

export const ThemeItem = styled.li`
  list-style-type: none;
  width: 100%;
  height: 175px;
  padding: 20px 10px;
  font-size: 24px;
  position: relative;
  color: white;

  background-color: ${({ $themeName }) => THEMES[$themeName].mainColor};

  &:hover {
    background-color: #ddd;
    color: ${({ $themeName }) => THEMES[$themeName].mainColor};
    cursor: pointer;
  }

  &::after {
    font-family: "font-gis" !important;
    position: absolute;
    bottom: 0;
    font-size: 2.5em;
    left: 10px;
    content: ${({ $themeName }) => THEMES[$themeName].icon};
  }
`;
