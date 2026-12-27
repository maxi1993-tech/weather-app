export const celsiusToFahrenheit = (celsius) => {
  return Math.round((celsius * 9) / 5 + 32);
};

export const kmhToMph = (kmh) => {
  return Math.round(kmh / 1.609344);
};
