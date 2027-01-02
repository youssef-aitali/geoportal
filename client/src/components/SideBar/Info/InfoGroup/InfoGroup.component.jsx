import { v4 as uuidv4 } from "uuid";
import InfoItem from "../InfoItem/InfoItem.component";
import { InfoGroupContainer } from "./InfoGroup.styles";

const InfoGroup = ({ clickedFeaturesGroupTitle, clickedFeaturesObj }) => {
  return (
    <InfoGroupContainer>
      <h3>{clickedFeaturesGroupTitle}</h3>

      {clickedFeaturesObj[clickedFeaturesGroupTitle].map(
        (clickedFeatureInfoSet) => (
          <InfoItem
            key={uuidv4()}
            clickedFeatureInfoSet={clickedFeatureInfoSet}
          />
        )
      )}
    </InfoGroupContainer>
  );
};

export default InfoGroup;
