function isRubyComing(list) {
  for (developer of list){
    if (developer.language === 'Ruby'){
      return true
    }
  }return false
}

const list1 = [
  {user: 'brad', language:'Ruby'},
  {user: 'bradley', language:'none'},
  {user: 'brent', language:'Ruby'},
  {user: 'badtyan', language:'Ruby'},
]

console.log(isRubyComing(list1))
// 304138a (Coding Meetup #3 - Higher-Order Functions Series - Is Ruby coming?)
