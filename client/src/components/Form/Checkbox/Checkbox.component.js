import React from "react";
import "./Form-Checkbox.styles.scss";

const CheckBox = ({ handleChange, label, id, isChecked }) => (
  <div className="form-check checkbox">
    <input
      className="form-check-input"
      type="checkbox"
      id={id}
      onChange={handleChange}
      checked={isChecked}
    />
    <label className="form-check-label form-check-customization" htmlFor={id}>
      {label}
    </label>
  </div>
);

export default CheckBox;
