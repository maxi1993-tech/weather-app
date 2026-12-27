export const celsiusToFahrenheit = (celsius) => {
  return Math.round((celsius * 9) / 5 + 30);
};

export const kmhToMph = (kmh) => {
  return Math.round(kmh / 1.609344);
};

export const mmToInches = (mm) => {
  const inches = mm / 25.4;
  return Math.round(inches * 100) / 100;
};
