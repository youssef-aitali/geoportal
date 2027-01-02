import { useContext } from "react";
import { MapContext } from "../../contexts/map.context";
import { v4 as uuidv4 } from "uuid";
import {
  MetaDataDialogBackdrop,
  MetaDataDialogContainer,
  MetaDataDialogHeader,
  CloseSideBarIcon,
  MetaDataDialogBody,
} from "./MetadataDialog.styles";

const emailRegexExp =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/gi;

const MetadataDialog = ({ dialogTitle, dialogContent }) => {
  const { setMetadataDialog } = useContext(MapContext);

  return (
    <MetaDataDialogBackdrop>
      <MetaDataDialogContainer>
        <MetaDataDialogHeader>
          <h5>{dialogTitle}</h5>
          <CloseSideBarIcon
            fontSize={"small"}
            onClick={() =>
              setMetadataDialog({
                isOpen: false,
                layerLabel: "",
                layerMetadata: {},
              })
            }
          />
        </MetaDataDialogHeader>
        <MetaDataDialogBody>
          <table>
            <tbody>
              {Object.entries(dialogContent).map((metadataItem) => (
                <tr key={uuidv4()}>
                  <td style={{ verticalAlign: "top" }}>
                    <strong>{`${metadataItem[0]}: `}</strong>
                  </td>
                  <td style={{ paddingLeft: "10px" }}>
                    {emailRegexExp.test(metadataItem[1]) ? (
                      <a href={"mailto:" + metadataItem[1]}>
                        {metadataItem[1]}
                      </a>
                    ) : (
                      metadataItem[1]
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </MetaDataDialogBody>
      </MetaDataDialogContainer>
    </MetaDataDialogBackdrop>
  );
};

export default MetadataDialog;
