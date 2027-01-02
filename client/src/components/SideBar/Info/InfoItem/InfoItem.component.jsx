import { v4 as uuidv4 } from "uuid";
import { PropertiesContainer, ZoomToExtentIcon } from "./InfoItem.styles";
import { useContext } from "react";
import { MapContext } from "../../../../contexts/map.context";

const InfoItem = ({ clickedFeatureInfoSet }) => {
  const { zoomToFeatureExtent } = useContext(MapContext);

  const handeZoomToExtent = (geometry) => {
    zoomToFeatureExtent(geometry);
  };

  return (
    <PropertiesContainer>
      {Object.entries(clickedFeatureInfoSet)
        .filter(
          (clickedFeatureInfoProperty) =>
            clickedFeatureInfoProperty[0] !== "Couche" &&
            clickedFeatureInfoProperty[0] !== "geometry"
        )
        .map((clickedFeatureInfoProperty) => (
          <li key={uuidv4()}>
            <strong>{clickedFeatureInfoProperty[0]} : </strong>
            <span>{clickedFeatureInfoProperty[1]}</span>
          </li>
        ))}
      <div>
        <ZoomToExtentIcon
          onClick={() => handeZoomToExtent(clickedFeatureInfoSet.geometry)}
        />
      </div>
    </PropertiesContainer>
  );
};

export default InfoItem;
