function UnitsMenu() {
  return (
    <div className="container-units-menu">
      <button type="button">Units</button>
      <div>
        <button type="button">Switch to Imperial</button>
        <fieldset>
          <legend>Temperature</legend>
          <label>
            <input type="radio" name="temperature" defaultChecked />
            Celsius (°C)
          </label>
          <label>
            <input type="radio" name="temperature" />
            Fahrenheit (°F)
          </label>
        </fieldset>
        <fieldset>
          <legend>Wind Speed</legend>
          <label>
            <input type="radio" name="wind-speed" defaultChecked />
            km/h
          </label>
          <label>
            <input type="radio" name="wind-speed" />
            mph
          </label>
        </fieldset>
        <fieldset>
          <legend>Precipitation</legend>
          <label>
            <input type="radio" name="precipitation" defaultChecked />
            Millimeters (mm)
          </label>
          <label>
            <input type="radio" name="precipitation" />
            Inches (in)
          </label>
        </fieldset>
      </div>
    </div>
  );
}

export default UnitsMenu;
