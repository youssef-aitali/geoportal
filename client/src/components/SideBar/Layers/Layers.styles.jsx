import styled from "styled-components";

export const LayersContainer = styled.div`
  position: relative;
`;

export const LayersNavTabs = styled.ul`
  display: flex;
  padding: 0;
  background-color: ${({ theme }) => theme.thirdColor};
  margin: 0;
`;

export const LayersNavTabsItem = styled.li`
  background-color: ${({ theme, $isactive }) =>
    $isactive ? theme.mainColor : theme.secondaryColor};
  color: white;

  display: inline-block;
  list-style-type: none;
  width: fit-content;
  text-align: center;
  padding: 10px 20px;
  margin-right: 10px;

  &:hover {
    cursor: pointer;
    background-color: ${({ theme }) => theme.mainColor};
  }
`;

export const LayersTabContent = styled.div`
  padding: 10px;
`;
