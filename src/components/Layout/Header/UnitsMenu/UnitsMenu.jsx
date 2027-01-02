import IconUnits from "../../../../../assets/images/icon-units.svg";
import IconDropdown from "../../../../../assets/images/icon-dropdown.svg";
import "./UnitsMenu.css";

function UnitsMenu() {
  return (
    <div className="units-menu-container">
      <button className="units-menu-button" type="button">
        <img className="units-menu-icon" src={IconUnits} alt="" />
        Units
        <img className="units-menu-arrow" src={IconDropdown} alt="" />
      </button>
      <div className="units-menu-panel">
        <button className="units-menu-switch" type="button">
          Switch to Imperial
        </button>
        <fieldset className="units-menu-group">
          <legend className="units-menu-title">Temperature</legend>
          <label className="units-menu-option">
            <input
              className="units-menu-radio"
              type="radio"
              name="temperature"
              defaultChecked
            />
            Celsius (°C)
          </label>
          <label className="units-menu-option">
            <input
              className="units-menu-radio"
              type="radio"
              name="temperature"
            />
            Fahrenheit (°F)
          </label>
        </fieldset>
        <fieldset className="units-menu-group">
          <legend className="units-menu-title">Wind Speed</legend>
          <label className="units-menu-option">
            <input
              className="units-menu-radio"
              type="radio"
              name="wind-speed"
              defaultChecked
            />
            km/h
          </label>
          <label className="units-menu-option">
            <input
              className="units-menu-radio"
              type="radio"
              name="wind-speed"
            />
            mph
          </label>
        </fieldset>
        <fieldset className="units-menu-group">
          <legend className="units-menu-title">Precipitation</legend>
          <label className="units-menu-option">
            <input
              className="units-menu-radio"
              type="radio"
              name="precipitation"
              defaultChecked
            />
            Millimeters (mm)
          </label>
          <label className="units-menu-option">
            <input
              className="units-menu-radio"
              type="radio"
              name="precipitation"
            />
            Inches (in)
          </label>
        </fieldset>
      </div>
    </div>
  );
}

export default UnitsMenu;
