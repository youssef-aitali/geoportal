import styled from "styled-components";
import { Focus } from "lucide-react";

export const PropertiesContainer = styled.ul`
  color: black;
  background-color: ${({ theme }) => theme.forthColor};
  padding: 0;
  margin-bottom: 5px;
  list-style-type: none;
  padding: 10px 0px 10px 10px;

  & > div:last-child {
    display: flex;
    justify-content: flex-end;
    margin-right: 10px;
  }
`;

export const ZoomToExtentIcon = styled(Focus)`
  &:hover {
    cursor: pointer;
  }
`;
