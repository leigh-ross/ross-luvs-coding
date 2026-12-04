function pigLatin(string) {
  if (/[^a-z]/i.test(string)) {
    return null;
  }
  let result = "";
  result = string.toLowerCase();

  if ("aeiou".includes(result[0])) {
    return result + "way";
  } else {
    while (!"aeiou".includes(result[0])) {
      let firstLetter = result[0];
      let restOfWord = result.slice(1);
      result = restOfWord + firstLetter;
      if (result === string.toLowerCase()) {
        break;
      }
    }
    return result + "ay";
  }
}

console.log(pigLatin("map")); // "apmay"
console.log(pigLatin("egg")); // "eggway"
console.log(pigLatin("tes3t5")); // null
