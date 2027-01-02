import styled from "styled-components";
import { Link } from "react-router";

export const NavBarContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
  box-shadow: 0px 1px 5px grey;
  z-index: 1;
`;

export const LogoContainer = styled(Link)`
  padding-left: 5px;

  > * {
    width: 150px;
  }
`;

export const SearchContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 500px;

  & > div {
    width: 100%;
    font-size: 14px;
    font-family: "DINNextLTPro-Condensed", Arial, sans-serif;

    & > input {
      color: white !important;
      background-color: ${({ theme }) => theme.mainColor};

      &::placeholder {
        color: ${({ theme }) => theme.forthColor};
      }
    }

    & path {
      fill: ${({ theme }) => theme.forthColor};
    }

    & button {
      color: ${({ theme }) => theme.forthColor};
      background-color: ${({ theme }) => theme.mainColor};
    }
  }
`;

export const SelectedThemeLoginContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 100%;

  & > div {
    height: 100%;
    width: fit-content;
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.mainColor};

    &:first-child {
      padding-right: 20px;

      &:hover {
        cursor: pointer;
      }

      &::before {
        font-family: "font-gis" !important;
        padding-right: 10px;
        font-size: 1.5em;
        content: ${({ theme }) => theme.icon};
      }
    }

    &:last-child {
      border-left: 0.5px solid;
      padding: 0 20px;

      &:hover {
        background-color: ${({ theme }) => theme.mainColor};
        border-left-color: ${({ theme }) => theme.mainColor};
        color: white;
        cursor: pointer;
      }
    }
  }
`;
