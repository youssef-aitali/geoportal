import styled from "styled-components";
import { X } from "lucide-react";

export const MetaDataDialogBackdrop = styled.div`
  background: rgba(137, 141, 142, 0.7);
  top: 0px;
  width: 100vw;
  height: 100vh;
  position: fixed;
  z-index: 99;
`;

export const MetaDataDialogContainer = styled.div`
  background-color: white;
  top: 100px;
  max-width: 600px;
  width: 600px;
  margin-left: calc(-600px / 2);
  left: 50%;
  right: 50%;
  max-height: 400px;
  position: fixed;
  z-index: 999;
  overflow-y: auto;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 2px;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2);
`;

export const MetaDataDialogHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${({ theme }) => theme.mainColor};
  padding: 10px 10px;
  color: white;

  & > h5 {
    margin-bottom: 0;
  }
`;

export const CloseSideBarIcon = styled(X)`
  &:hover {
    cursor: pointer;
  }
`;

export const MetaDataDialogBody = styled.div`
  background-color: ${({ theme }) => theme.forthColor};
  padding: 20px 10px;

  tr > td:first-child {
    white-space: nowrap;
  }
`;
