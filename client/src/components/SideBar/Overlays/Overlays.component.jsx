import { useContext } from "react";
import { MapContext } from "../../../contexts/map.context";
import ImportForm from "./ImportForm/ImportForm.component";
import InputForm from "./InputForm/InputForm.component";
import {
  OverlaysContainer,
  OverlayTypesSwitcher,
  OverlayContent,
  AddOverlayContainer,
} from "./Overlays.styles";

import { CircleX } from "lucide-react";

const Overlays = () => {
  const {
    overlayType,
    handleOverlayTypeChange,
    handleInputOverlayAddUpdate,
    inputCoordinatesList,
    inputOverlaysEditingMode,
    handleInputOverlayEditCancel,
    handleImportOverlayAdd,
  } = useContext(MapContext);

  const handleOverlayAddUpdate = (event) => {
    event.preventDefault();
    if (overlayType === "input") {
      handleInputOverlayAddUpdate();
    } else {
      handleImportOverlayAdd();
    }
  };

  return (
    <OverlaysContainer>
      <OverlayTypesSwitcher>
        <input
          type="radio"
          id="input-coordinates"
          name="superposition"
          value="input"
          onChange={handleOverlayTypeChange}
          checked={overlayType === "input"}
        />
        <label htmlFor="input-coordinates">Saisir les coordonnées</label>
        <input
          type="radio"
          id="import-file"
          name="superposition"
          value="import"
          onChange={handleOverlayTypeChange}
          checked={overlayType === "import"}
        />
        <label htmlFor="import-file">Importer un fichier</label>
      </OverlayTypesSwitcher>
      <OverlayContent>
        <form onSubmit={(e) => handleOverlayAddUpdate(e)}>
          {overlayType === "input" ? <InputForm /> : <ImportForm />}
          <AddOverlayContainer>
            <button
              type="submit"
              disabled={
                overlayType === "input" && inputCoordinatesList.length < 3
              }
            >
              {!inputOverlaysEditingMode
                ? "+ Ajouter à la carte"
                : "+ Actualiser sur la carte"}
            </button>
            {inputOverlaysEditingMode && (
              <button onClick={() => handleInputOverlayEditCancel()}>
                <CircleX />
                Annuler
              </button>
            )}
          </AddOverlayContainer>
        </form>
      </OverlayContent>
    </OverlaysContainer>
  );
};

export default Overlays;
