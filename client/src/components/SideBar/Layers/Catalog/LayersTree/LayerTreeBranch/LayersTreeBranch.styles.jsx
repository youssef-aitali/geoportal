import styled from "styled-components";
import { Info } from "lucide-react";

export const LayersListContainer = styled.div`
  padding: 5px 10px;
  background-color: ${({ theme }) => theme.thirdColor};
  color: ${({ theme }) => theme.secondaryColor};
`;

export const LayerCheckBoxItem = styled.li`
  list-style-type: none;
  display: flex;

  & > label {
    margin-left: 8px;

    &:hover {
      cursor: pointer;
    }
  }

  & > input {
    accent-color: ${({ theme }) => theme.forthColor};
  }
`;

export const InfoIcon = styled(Info)`
  color: ${({ theme }) => theme.secondaryColor};
  padding-right: 5px;

  &:hover {
    cursor: pointer;
  }
`;
