function to24hourtime(hour, minute, period) {
  if (period === "pm") {
    if (hour < 12) {
      hour += 12;
    }
  } else {
    if (hour === 12) {
      hour = 0;
    }
  }
  return `${String(hour).padStart(2, "0")}${String(minute).padStart(2, "0")}`;
}

console.log(to24hourtime(1, 0, "am"), "Expected: 0100"); // Input =  1:00 am
console.log(to24hourtime(1, 0, "pm"), "Expected: 1300"); // Input =  1:00 pm
console.log(to24hourtime(12, 0, "am"), "Expected: 0000"); // Input = 12:00 am
console.log(to24hourtime(12, 0, "pm"), "Expected: 1200"); // Input = 12:00 pm
console.log(to24hourtime(6, 30, "am"), "Expected: 0630"); // Input =  6:30 am
console.log(to24hourtime(9, 45, "pm"), "Expected: 2145"); // Input =  9:45 pm
