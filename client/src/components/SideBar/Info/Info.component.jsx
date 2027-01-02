/* import React from 'react';
import "./Info.styles.scss";
import Popup from './Popup/Popup.component';
import { v4 as uuidv4 } from 'uuid';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

class Info extends React.Component {
      
    render() {

       const {popups_data, handleInfoClosing} = this.props;

       return (
            <div className="info-container">
                <div className="info-header">
                    <h2>Informations</h2>
                    <div className="layers-closing" onClick={handleInfoClosing}>
                        <FontAwesomeIcon icon={faXmark} size="2xl" />
                    </div>
                </div>
                {
                    popups_data && (
                        popups_data.map(popup_data => (
                            <Popup key={uuidv4()} popup_data_item={popup_data} />
                        ))
                    
                    )
                }
            </div>
        );
    }
}

export default Info; */

import { useContext } from "react";
import { MapContext } from "../../../contexts/map.context";
import { v4 as uuidv4 } from "uuid";

import { InfoContainer, InfoList } from "./Info.styles";
import InfoGroup from "./InfoGroup/InfoGroup.component";

const Info = () => {
  const { clickedFeatures } = useContext(MapContext);

  return (
    <InfoContainer>
      {!Object.keys(clickedFeatures).length ? (
        <p>
          Veuillez cliquer sur une entité de la carte pour afficher ses
          informations ici.
        </p>
      ) : (
        <InfoList>
          {Object.keys(clickedFeatures).map((featuresGroupKey) => (
            <InfoGroup
              key={uuidv4()}
              clickedFeaturesGroupTitle={featuresGroupKey}
              clickedFeaturesObj={clickedFeatures}
            />
          ))}
        </InfoList>
      )}
    </InfoContainer>
  );
};

export default Info;
