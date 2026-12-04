function multiTable(number) {
  let table = "";
  for (let i = 1; i <= 10; i++) {
    let result = i * number;
    table += `${i} * ${number} = ${result}\n`;
  }
  return table.trimEnd();
}

console.log(multiTable(3));
