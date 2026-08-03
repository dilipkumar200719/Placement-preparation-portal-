const codingQuestions = [
  {
    id: 1,
    title: "Reverse a String",
    difficulty: "Easy",
    company: "TCS",
    problem:
      "Write a function to reverse a string.",
    input: "hello",
    output: "olleh",
    solution: `
function reverseString(str){
  return str.split('').reverse().join('');
}
    `
  },

  {
    id: 2,
    title: "Palindrome Check",
    difficulty: "Easy",
    company: "Infosys",
    problem:
      "Check whether a string is palindrome.",
    input: "madam",
    output: "true",
    solution: `
function palindrome(str){
 return str === str.split('').reverse().join('');
}
    `
  },

  {
    id: 3,
    title: "Two Sum",
    difficulty: "Medium",
    company: "Accenture",
    problem:
      "Find two indices whose sum equals target.",
    input: "[2,7,11,15], target=9",
    output: "[0,1]",
    solution: "HashMap Approach"
  }
];

export default codingQuestions;