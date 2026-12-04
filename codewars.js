function twoSum(numbers, target) {
  for (let i=0; i<numbers.length; i++){
    for (let j=i+1; j<numbers.length ; j++){
      if (target === numbers[i] + numbers[j]){
        return [i, j]
      }
    } 
  }
    return [];
}


const list = [1,2,3,4]
console.log(twoSum(list, 3))