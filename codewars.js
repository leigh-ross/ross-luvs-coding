function descendingOrder(n) {
  stringOfNumbers = String(n);
  const unordList = stringOfNumbers.split("").map(Number);
  const ordList = unordList.sort((a, b) => b - a).join("");
  return Number(ordList);
}

let n = 182752;

console.log(descendingOrder(n));
