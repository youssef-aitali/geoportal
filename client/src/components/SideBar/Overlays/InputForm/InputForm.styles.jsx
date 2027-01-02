import styled from "styled-components";
import { Trash, Pencil, GripVertical } from "lucide-react";

export const InputFormContainer = styled.div`
  padding: 10px;
  background-color: ${({ theme }) => theme.secondaryColor};

  & > div:first-child {
    display: flex;
    align-items: center;
    width: 100%;

    label {
      white-space: nowrap;
    }

    input[type="text"] {
      width: 100%;
      height: 36px;
      background-color: ${({ theme }) => theme.thirdColor};
      color: white;
      padding: 2px 5px;
      border: none;
      margin-left: 10px;

      &::placeholder {
        color: white;
      }

      &:focus {
        outline: 1px solid white;
      }
    }
  }
`;

export const CoordinatesInputs = styled.div`
  display: grid;
  grid-template-columns: 5% 40% 5% 40% 10%;
  align-items: center;
  justify-items: start;
  margin-top: 4px;

  & > input {
    width: 90%;
    height: 36px;
    background-color: ${({ theme }) => theme.thirdColor};
    color: white;
    padding: 2px 5px;
    border: none;

    &:focus {
      outline: 1px solid white;
    }
  }

  & > button {
    width: 30px;
    height: 30px;
    border: 1px solid transparent;
    color: white;
    background-color: ${({ theme }) => theme.thirdColor};
    padding: 0;

    &:hover {
      background-color: ${({ theme }) => theme.secondaryColor};
      border-color: #adadad;
    }
  }
`;

export const CoordinatesTable = styled.div`
  margin-top: 20px;

  & > table {
    width: 100%;
  }

  thead > tr {
    color: ${({ theme }) => theme.secondaryColor};
    background-color: ${({ theme }) => theme.forthColor};
  }

  & > table,
  td {
    border: 1px solid ${({ theme }) => theme.thirdColor};
    text-align: center;
  }

  td {
    padding: 5px 0;
  }
`;

export const EditIcon = styled(Pencil)`
  &:hover {
    cursor: pointer;
  }
`;

export const DeleteIcon = styled(Trash)`
  &:hover {
    cursor: pointer;
  }
`;

export const DragIcon = styled(GripVertical)`
  outline: none;

  &:hover {
    cursor: move;
  }
`;
