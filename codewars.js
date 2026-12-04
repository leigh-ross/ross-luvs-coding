function buildFun(n) {
  let res = [];

  for (let i = 0; i < n; i++) {
    res.push(function () {
      return i;
    });
  }
  return res;
}

console.log(buildFun(10)[0](), "Expected:", 0);
console.log(buildFun(10)[1](), "Expected:", 1);
console.log(buildFun(10)[2](), "Expected:", 2);
console.log(buildFun(10)[3](), "Expected:", 3);
console.log(buildFun(10)[4](), "Expected:", 4);
console.log(buildFun(10)[5](), "Expected:", 5);
console.log(buildFun(10)[6](), "Expected:", 6);
console.log(buildFun(10)[7](), "Expected:", 7);
console.log(buildFun(10)[8](), "Expected:", 8);
console.log(buildFun(10)[9](), "Expected:", 9);

/*

The Array contains Functions: buildFun(10) doesn't return [0, 1, 2...]. It returns an array of 10 functions.

The Test Executes Them: The test buildFun(10)[i]() grabs a function from the array and runs it using the ().

The Bug: The given code uses console.log(i). Printing to the console returns undefined, which fails the test.

The Fix: Change console.log(i) to return i.

The Closure: Because the loop uses let i instead of var i, each function "remembers" its specific iteration number (0, 1, 2, etc.) instead of all sharing the final number.

*/
