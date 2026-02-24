// Write code inside the functions
// You will have to figure out what parameters to include
// All functions must use recursion

function lengthOfString(str, len = 0) {
  // If the length is 0 (base case), return len (0).
  // if (str.length === 0) return len;
  if (!str.length) return len;

  // Remove the first letter of the string
  let restOfString = str.substring(1);

  // Call function again, with updated string and len
  return lengthOfString(restOfString, ++len);
}

function sumOfArray(arr, index = 0, sum = 0) {
  // This function returns the sum of all of the numbers in a given array.
  if (index === arr.length) {
    return sum;
  }
  sum += arr[index];
  return sumOfArray(arr, index + 1, sum);
}

function findMax(arr, index = 0, max = arr[0]) {
  // This function returns the largest number in a given array.
  if (index === arr.length) {
    return max
  }

  if (arr[index] > max) {
    max = arr[index]
  }
  return findMax(arr, index + 1, max);
}

function factorial(num, fact = 1) {
  // This function returns the factorial of a given number.
  if (num === 1) {
    return fact;
  }
  fact *= num;
  return factorial(num - 1, fact);
}

function fibonacci(num, n1=1, n2=1, fib=0) {
  // This function returns the Nth number in the fibonacci sequence.
  // https://en.wikipedia.org/wiki/Fibonacci_number
  // For this function, the first two fibonacci numbers are 1 and 1
  if (num === 1 || num === 2) {
    return 1;
  }

  if (num === 3) {
    return n1 + n2;
  }

  fib = n1 + n2;
  n1 = n2;
  n2 = fib
  return fibonacci(num - 1, n1, n2, fib)
}

// function fibonacci(num) {
//   if (num <= 2) {
//     return 1;
//   }
//   return fibonacci(num - 1) + fibonacci(num - 2);
// }

function coinFlips(int) {
  // This function returns an array of all possible outcomes from flipping a coin N times.
  // Input type: Integer
  // For example, coinFlips(2) would return the following:
  // ["HH", "HT", "TH", "TT"]
  // H stands for Heads and T stands for tails
  // Represent the two outcomes of each flip as "H" or "T"
  if (int === 1) {
    return ['H', 'T'];
  }
  const previous = coinFlips(int - 1);
  return [...previous.map((flip) => flip + 'H'), ...previous.map((flip)=> flip + 'T')]
}

function letterCombinations(arr) {
  // This function returns an array of all combinations of the given letters
  // Input type: Array of single characters
  // For example, letterCombinations(["a","b","c"]) would return the following:
  // ["a","b","c","ab","ac","ba","bc","ca","cb","abc","acb","bac","bca","cab","cba"]
  let results = [];
  if (arr.length === 1) return arr

  for (let i = 0; i < arr.length; i++) {
    let current = arr[i];
    let remaining = arr.filter((_, idx) => idx != i);
    let smallerPerm = letterCombinations(remaining);
    results.push(current);

    smallerPerm.forEach(perm => {
      results.push(arr[i] + perm)
    });

  }
  return results;
}

module.exports = {
  lengthOfString,
  sumOfArray,
  findMax,
  factorial,
  fibonacci,
  coinFlips,
  letterCombinations,
};
