import styled from "styled-components";
import { X } from "lucide-react";

export const SidebarContainer = styled.div`
  background-color: ${({ theme }) => theme.mainColor};
  color: white;
  height: 100%;
  overflow-y: hidden;
  display: flex;
  flex-direction: column;
`;

export const SidebarHeader = styled.div`
  background-color: ${({ theme }) => theme.thirdColor};
  padding: 20px 15px 5px 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: bold;
`;

export const CloseSideBarIcon = styled(X)`
  margin-bottom: 8px;

  &:hover {
    cursor: pointer;
  }
`;

export const SidebarBody = styled.div`
  overflow-y: auto;
`;
