import styled from "styled-components";

export const CatalogContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ThemeSelector = styled.div`
  color: white;
  background-color: ${({ theme }) => theme.secondaryColor};
  padding: 8px 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &:hover {
    cursor: pointer;
    background-color: white;
    color: ${({ theme }) => theme.secondaryColor};
  }
`;

export const ThemeSelectorIcon = styled.div`
  background-color: ${({ theme }) => theme.thirdColor};
  width: 100px;
  height: 27px;
  padding: 2px 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  table {
    width: 40px;
    height: 22.4px;
    border-spacing: 1px;
    border-collapse: separate;

    tr {
      td {
        width: 4px;
        height: 4px;
      }
    }
  }
`;

export const CatalogBody = styled.div`
  padding-top: 15px;
`;
