function convertToMixedNumeral(parm) {
  const parts = parm.split("/");
  let numerator = Number(parts[0]);
  let denominator = Number(parts[1]);

  const isNegative = numerator < 0 !== denominator < 0;

  numerator = Math.abs(numerator);
  denominator = Math.abs(denominator);

  const whole = Math.floor(numerator / denominator);
  const remainder = numerator % denominator;

  const wholeSign = isNegative ? "-" : "";

  if (remainder === 0) {
    return `${wholeSign}${whole}`;
  }

  if (whole === 0) {
    return `${wholeSign}${remainder}/${denominator}`;
  }
  return `${wholeSign}${whole} ${remainder}/${denominator}`;
}
