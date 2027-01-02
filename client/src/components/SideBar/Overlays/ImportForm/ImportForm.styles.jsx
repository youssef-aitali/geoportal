import styled from "styled-components";

export const ImportFormContainer = styled.div`
  padding: 10px;
  background-color: ${({ theme }) => theme.secondaryColor};

  & > table {
    white-space: nowrap;

    td {
      padding-bottom: 2px;
    }

    input[type="text"] {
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

    input[type="file"]::file-selector-button {
      width: 48%;
      height: 36px;
      background-color: ${({ theme }) => theme.thirdColor};
      color: white;
      border: none;
      cursor: pointer;
    }

    select {
      width: fit-content;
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
  }
`;
