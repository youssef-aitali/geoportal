import styled from "styled-components";
import { ToastContainer } from "react-toastify";

export const MapViewContainer = styled.div`
  display: grid;
  width: 100vw;
  padding: 0;
  grid-template-rows: 56px calc(100vh - 112px) 56px;
  user-select: none;
`;

export const MapViewBody = styled.div`
  display: grid;
  grid-template-columns: ${({ $sideBarVisibility }) =>
    $sideBarVisibility ? "370px calc(100vw - 370px)" : "100vw"};
`;

export const NotificationContainer = styled(ToastContainer)`
  &&&.Toastify__toast-container--top-center {
    --toastify-font-family: "DINNextLTPro-Condensed";
    top: 80px;
    width: fit-content;

    .Toastify__toast {
      border-radius: 0;

      .Toastify__toast-body {
        padding: 0 10px;
      }
    }
  }
`;
