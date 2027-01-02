import styled from "styled-components";

import {
  Trash,
  GripVertical,
  Info,
  X,
  Ellipsis,
  Eye,
  EyeOff,
  Focus,
  Pencil,
} from "lucide-react";

export const MyLayersContainer = styled.div``;

export const MyLayersList = styled.ul`
  padding-left: 0;
  margin: 0;
`;

export const MyLayersItemContainer = styled.li`
  background-color: ${({ theme }) => theme.thirdColor};
  color: ${({ theme }) => theme.secondaryColor};
  list-style-type: none;
  padding: 5px 10px;
  margin-bottom: 1px;
`;

export const MyLayersItem = styled.div`
  display: flex;
  justify-content: space-between;

  & > div:first-child {
    width: 85%;
    display: flex;

    span {
      margin-left: 5px;
      width: 70%;

      &:hover {
        cursor: pointer;
      }
    }
  }
`;

export const DragIcon = styled(GripVertical)`
  outline: none;

  &:hover {
    cursor: move;
  }
`;

export const InfoIcon = styled(Info)`
  color: ${({ $isOverlayer }) => ($isOverlayer ? "#ddd" : null)};
  &:hover {
    cursor: ${({ $isOverlayer }) => ($isOverlayer ? "default" : "pointer")};
  }
`;

export const ShowOptionsIcon = styled(Ellipsis)`
  &:hover {
    cursor: pointer;
  }
`;

export const CloseOptionsIcon = styled(X)`
  &:hover {
    cursor: pointer;
  }
`;

export const VisibilityOffIcon = styled(EyeOff)`
  &:hover {
    cursor: pointer;
  }
`;

export const EditIcon = styled(Pencil)`
  &:hover {
    cursor: pointer;
  }
`;

export const OpacitySlider = styled.input`
  accent-color: ${({ theme }) => theme.mainColor};
  background-color: white;
  width: 70px;
  margin-left: 10px;

  &:hover {
    outline: none;
    accent-color: ${({ theme }) => theme.secondaryColor};
  }
`;

export const MyLayersItemOptions = styled.div`
  display: flex;
  justify-content: space-between;

  & > div:first-child {
    display: flex;
  }
`;

export const VisibilityIcon = styled(Eye)`
  &:hover {
    cursor: pointer;
  }
`;

export const DeleteIcon = styled(Trash)`
  &:hover {
    cursor: pointer;
  }
`;

export const ZoomToExtentIcon = styled(Focus)`
  &:hover {
    cursor: pointer;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 10px 7px;

  & > button {
    padding: 6px 12px;
    border: 1px solid transparent;
    width: 47%;
    color: ${({ theme }) => theme.secondaryColor};

    &:hover {
      color: white;
      background-color: ${({ theme }) => theme.mainColor};
      border-color: #adadad;
    }
  }
`;
