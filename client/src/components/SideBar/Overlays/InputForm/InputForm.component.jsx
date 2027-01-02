import {
  CoordinatesInputs,
  CoordinatesTable,
  DeleteIcon,
  EditIcon,
  InputFormContainer,
} from "./InputForm.styles";
import { MapContext } from "../../../../contexts/map.context";
import { useContext, useState } from "react";
import { v4 as uuidv4 } from "uuid";

import { Plus, Check } from "lucide-react";

const InputForm = () => {
  const {
    overlayName,
    setOverlayName,
    inputCoordinates,
    setInputCoordinates,
    handleCoordinateChange,
    inputCoordinatesList,
    handleInputCoordinatesListAdd,
    handleInputCoordinatesListDelete,
    handleInputCoordinatesListUpdate,
  } = useContext(MapContext);

  const AddCoordinates = (event) => {
    event.preventDefault();
    handleInputCoordinatesListAdd();
  };

  const [editingMode, setEditingMode] = useState(false);
  const [currentInputCoordinates, setCurrentInputCoordinates] = useState({
    rowId: undefined,
    X: undefined,
    Y: undefined,
  });

  const editInputCoordinatesRow = (rowCoordinates, rowCoordinatesId) => {
    if (!editingMode || rowCoordinatesId !== currentInputCoordinates.rowId) {
      setInputCoordinates({ X: undefined, Y: undefined });
      setEditingMode(true);
      setCurrentInputCoordinates({
        rowId: rowCoordinatesId,
        X: rowCoordinates[0],
        Y: rowCoordinates[1],
      });
    } else {
      setEditingMode(false);
      setCurrentInputCoordinates({
        rowId: undefined,
        X: undefined,
        Y: undefined,
      });
    }
  };

  const handleCoordinateRowChange = (coordinateAxis, newValue) => {
    setCurrentInputCoordinates({
      ...currentInputCoordinates,
      [coordinateAxis]: newValue,
    });
  };

  const updateInputCoordinatesRow = (newInputCoordinatesRow) => {
    handleInputCoordinatesListUpdate(newInputCoordinatesRow);
    setEditingMode(false);
    setCurrentInputCoordinates({
      rowId: undefined,
      X: undefined,
      Y: undefined,
    });
  };

  return (
    <InputFormContainer>
      <div>
        <label htmlFor="layer-title">Nom de la couche</label>
        <input
          type="text"
          id="layer-title"
          name="layer-title"
          placeholder="Nom de la couche"
          value={overlayName}
          onChange={(e) => setOverlayName(e.target.value)}
          required
        />
      </div>
      <CoordinatesInputs>
        {!editingMode ? (
          <>
            <label htmlFor="x-coordinate">X</label>
            <input
              type="number"
              id="x-coordinate"
              name="x-coordinate"
              min="0"
              value={inputCoordinates.X ?? ""}
              onChange={(e) => handleCoordinateChange("X", e.target.value)}
            />
            <label htmlFor="y-coordinate">Y</label>
            <input
              type="number"
              id="y-coordinate"
              name="y-coordinate"
              min="0"
              value={inputCoordinates.Y ?? ""}
              onChange={(e) => handleCoordinateChange("Y", e.target.value)}
            />
            <button
              disabled={
                inputCoordinates.X === undefined ||
                inputCoordinates.Y === undefined ||
                inputCoordinates.X === "" ||
                inputCoordinates.Y === ""
              }
              onClick={(e) => AddCoordinates(e)}
            >
              <Plus />
            </button>
          </>
        ) : (
          <>
            <label htmlFor="x-coordinate">X</label>
            <input
              type="number"
              id="x-coordinate"
              name="x-coordinate"
              min="0"
              value={currentInputCoordinates.X}
              onChange={(e) => handleCoordinateRowChange("X", e.target.value)}
            />
            <label htmlFor="y-coordinate">Y</label>
            <input
              type="number"
              id="y-coordinate"
              name="y-coordinate"
              min="0"
              value={currentInputCoordinates.Y}
              onChange={(e) => handleCoordinateRowChange("Y", e.target.value)}
            />
            <button
              disabled={
                currentInputCoordinates.X === undefined ||
                currentInputCoordinates.Y === undefined ||
                currentInputCoordinates.X === "" ||
                currentInputCoordinates.Y === ""
              }
              onClick={() => updateInputCoordinatesRow(currentInputCoordinates)}
            >
              <Check />
            </button>
          </>
        )}
      </CoordinatesInputs>
      {inputCoordinatesList.length > 0 && (
        <CoordinatesTable>
          <table>
            <thead>
              <tr>
                <td>N°</td>
                <td style={{ minWidth: "70px" }}>X</td>
                <td style={{ minWidth: "70px" }}>Y</td>
                <td>Modifier</td>
                <td>Supprimer</td>
              </tr>
            </thead>
            <tbody>
              {inputCoordinatesList.map((inputCoordinatesItem, index) => (
                <tr key={uuidv4()}>
                  <td>{index + 1}</td>
                  <td>{inputCoordinatesItem[0]}</td>
                  <td>{inputCoordinatesItem[1]}</td>
                  <td>
                    <EditIcon
                      onClick={() =>
                        editInputCoordinatesRow(inputCoordinatesItem, index)
                      }
                    />
                  </td>
                  <td>
                    <DeleteIcon
                      onClick={() => handleInputCoordinatesListDelete(index)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CoordinatesTable>
      )}
    </InputFormContainer>
  );
};

export default InputForm;
