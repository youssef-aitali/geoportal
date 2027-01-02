import { styled } from "styled-components";

import { ChevronDown, ChevronUp, Plus, Minus } from "lucide-react";

export const LayersTreeNodeContainer = styled.div`
  background-color: ${({ theme, $nodeLevel }) =>
    $nodeLevel === 0 ? theme.secondaryColor : theme.forthColor};
  padding: 5px 10px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 1px;

  &:hover {
    cursor: pointer;
  }

  & > span {
    color: ${({ theme, $nodeLevel, $isOpen }) =>
      $nodeLevel === 0 && $isOpen
        ? "white"
        : $nodeLevel === 0 && !$isOpen
          ? theme.thirdColor
          : theme.secondaryColor};
  }
`;

export const UpArrowIcon = styled(ChevronUp)`
  color: "white";
`;

export const DownArrowIcon = styled(ChevronDown)`
  color: ${({ theme }) => theme.mainColor};

  &:hover {
    color: "white";
  }
`;

export const PlusIcon = styled(Plus)`
  color: ${({ theme }) => theme.secondaryColor};
`;

export const MinusIcon = styled(Minus)`
  color: ${({ theme }) => theme.secondaryColor};
`;
