import styled from "styled-components";

export const FooterContainer = styled.div`
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: center;
  font-weight: bold;
  box-shadow: 0px -1px 5px grey;
  color: ${({ theme }) => theme.mainColor};
`;

export const FooterGroup = styled.div`
  height: 100%;
  display: flex;
  align-items: center;

  &:nth-child(2) > div:first-child {
    border-left: 0.5px solid;
  }

  &:nth-child(2) {
    justify-self: center;
  }

  &:last-child {
    justify-self: end;
    padding: 0 20px;

    &:hover {
      background-color: ${({ theme }) => theme.mainColor};
      color: white;
    }
  }
`;

export const NavItem = styled.div`
  height: 100%;
  padding: auto 5px;
  border-right: 0.5px solid;
  position: relative;
  width: 85px;
  text-align: center;

  background-color: ${({ theme, $isactive }) =>
    $isactive ? theme.mainColor : null};
  color: ${({ $isactive }) => ($isactive ? "white" : null)};

  &:hover {
    background-color: ${({ theme }) => theme.mainColor};
    color: white;
    cursor: pointer;
  }
`;

export const TextIconContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
`;

export const ToolsContainer = styled.ul`
  display: flex;
  position: absolute;
  bottom: 56px;
  left: 0px;
  z-index: 2;
  background-color: ${({ theme }) => theme.secondaryColor};
  margin: 0;
  padding: 0;
  height: inherit;

  li {
    display: inline-block;
    list-style-type: none;
    border-right: 0.5px solid;
    width: 60px;
    text-align: center;
    line-height: 56px;

    &:last-child {
      border-right: none;
    }
  }

  li:hover {
    background-color: ${({ theme }) => theme.thirdColor};
  }
`;

export const PrintingContainer = styled.div`
  position: absolute;
  bottom: 56px;
  left: 0px;
  z-index: 2;
  background-color: ${({ theme }) => theme.mainColor};
  margin: 0;
  padding: 15px;
  height: 195px;
  width: 300px;

  &:hover {
    cursor: default;
  }

  & > input {
    width: 100%;
    height: 36px;
    background-color: ${({ theme }) => theme.thirdColor};
    color: white;
    padding: 2px 5px;
    border: none;

    &::placeholder {
      color: white;
    }

    &:focus {
      outline: 1px solid white;
    }
  }
`;

export const LegendCheckboxContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 10px 0;

  & > label {
    margin-left: 8px;

    &:hover {
      cursor: pointer;
    }
  }

  & > input {
    accent-color: ${({ theme }) => theme.thirdColor};
  }
`;

export const LayoutScaleContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;

  select {
    width: 48%;
    height: 36px;
    background-color: ${({ theme }) => theme.thirdColor};
    color: white;
    border: none;

    &:hover {
      cursor: pointer;
    }

    &:focus {
      outline: 1px solid white;
    }

    option {
      margin: 20px 0;
      background-color: white;
      color: ${({ theme }) => theme.mainColor};

      &:hover {
        cursor: pointer;
      }
    }
  }
`;

export const ExportFormatContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  padding: 15px 0;

  button {
    background-color: white;
    border: none;
    margin-left: 5px;
    padding: 5px 10px;
    color: ${({ theme }) => theme.mainColor};

    &:hover {
      background-color: ${({ theme }) => theme.thirdColor};
      color: white;
      outline: 1px solid white;
    }
  }
`;
