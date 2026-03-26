
function capitalize(string) {
  return string[0].toUpperCase() + string.slice(1)
}

function reverseString(string) {
  return string.split("").reverse().join("")
}

const calculator = {
  add(num1, num0){
    return num1 + num0
  },
  subtract(num1, num0){
    return num1 - num0
  },
  divide(num1, num0){
    return num1 / num0  
  },
  multiply(num1, num0){
    return num1 * num0 
  },
}

function caesarCipher(key, string) {

  const alphabed = "abcdefghijklmnopqrstuvwxyz"
  const alphabedArray = alphabed.split("")

  const splitString = string.split("")

  const resulet = [];

  for (let i = 0; i < splitString.length; i++) {    

    const originalLetter = splitString[i]

    const indexOfLetter = alphabedArray.findIndex(letter => letter === splitString[i].toLowerCase())//get index

    if (indexOfLetter === -1) {
      resulet.push(originalLetter)
      continue
    }

    let currentKey = (indexOfLetter + key) % alphabedArray.length //wraping and also set current index

    addLetter(currentKey, originalLetter)

  }

  function addLetter (index, originalLetter) {
    const currentLetter = alphabedArray[index]

    if (originalLetter == originalLetter.toUpperCase()) {
      resulet.push(currentLetter.toUpperCase())
    }
    else {
      resulet.push(currentLetter) // push letter from alphabed into final resulet
    }
  }

  return resulet.join("")
  
}


function analyzeArray (array) {

  const object = {
    average: array.reduce((a, b) => a + b) / array.length,
    min: Math.min(...array),
    max: Math.max(...array),
    length: array.length
  };

  return object
}


//[1,8,3,4,2,6]


export {capitalize, reverseString, calculator, caesarCipher, analyzeArray}