import styled from "styled-components";

export const OverlaysContainer = styled.div`
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const OverlayTypesSwitcher = styled.div`
  display: flex;
  justify-content: center;

  & > input {
    height: 1px;
    width: 1px;
    border: 0;
    overflow: hidden;
  }

  & > label {
    background-color: white;
    color: ${({ theme }) => theme.secondaryColor};
    line-height: 1;
    text-align: center;
    padding: 6px 12px;
    margin-right: -1px;
    border: 1px solid transparent;
    width: 140px;
    cursor: pointer;

    &:hover {
      color: white;
      background-color: ${({ theme }) => theme.secondaryColor};
      border-color: #adadad;
    }
  }

  & > input:checked + label {
    color: white;
    background-color: ${({ theme }) => theme.secondaryColor};
    border-color: ${({ theme }) => theme.secondaryColor};
  }
`;

export const OverlayContent = styled.div`
  padding: 10px;
`;

export const AddOverlayContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;
  padding: 15px 0;

  & > button {
    padding: 6px 12px;
    border: 1px solid transparent;
    width: 47%;
    color: white;
    background-color: ${({ theme }) => theme.secondaryColor};

    &:hover {
      color: white;
      background-color: ${({ theme }) => theme.mainColor};
      border-color: #adadad;
    }
  }
`;
