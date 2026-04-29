export const codingQuestions = [


  {
    category: "React",
    type: "output",
    question: "What will be the output?",
    code: `const [count, setCount] = useState(0);

useEffect(() => {
  setCount(count + 1);
}, []);

console.log(count);`,
    options: ["0", "1", "Error", "Infinite loop"],
    answer: "1",
    explanation: "useEffect runs after first render and updates count to 1."
  },

  {
    category: "React",
    type: "error",
    question: "What is wrong in this code?",
    code: `const [count, setCount] = useState(0);

setCount(count + 1);`,
    options: [
      "Nothing wrong",
      "State update inside render",
      "Wrong syntax",
      "Missing import"
    ],
    answer: "State update inside render",
    explanation: "Calling setState directly in render causes infinite re-render."
  },

  {
    category: "React",
    type: "output",
    question: "What will this render?",
    code: `{true && <p>Hello</p>}`,
    options: ["Hello", "Nothing", "Error", "true"],
    answer: "Hello",
    explanation: "true && expression renders the expression."
  },

  {
    category: "React",
    type: "concept",
    question: "Why do we use keys in lists?",
    code: `{items.map((item, i) => <p key={i}>{item}</p>)}`,
    options: [
      "For styling",
      "For React reconciliation",
      "For performance only",
      "No reason"
    ],
    answer: "For React reconciliation",
    explanation: "Keys help React identify elements efficiently."
  },

  {
    category: "React",
    type: "output",
    question: "What will be logged?",
    code: `useEffect(() => {
  console.log("A");
});

useEffect(() => {
  console.log("B");
}, []);`,
    options: ["A B", "B A", "Only A", "Only B"],
    answer: "A B",
    explanation: "Both run on mount, but first declared runs first."
  },


  {
    category: "JavaScript",
    type: "output",
    question: "What will be the output?",
    code: `console.log(typeof null);`,
    options: ["null", "object", "undefined", "number"],
    answer: "object",
    explanation: "This is a known JavaScript bug."
  },

  {
    category: "JavaScript",
    type: "output",
    question: "What will be printed?",
    code: `console.log(0.1 + 0.2 === 0.3);`,
    options: ["true", "false", "Error", "NaN"],
    answer: "false",
    explanation: "Floating point precision issue."
  },

  {
    category: "JavaScript",
    type: "error",
    question: "What is the issue?",
    code: `for(var i=0;i<3;i++){
  setTimeout(()=>console.log(i),100);
}`,
    options: [
      "Syntax error",
      "Closure issue",
      "Async issue",
      "No issue"
    ],
    answer: "Closure issue",
    explanation: "var is function scoped, so i becomes 3 for all."
  },

  {
    category: "JavaScript",
    type: "output",
    question: "What will be the output?",
    code: `console.log([] == false);`,
    options: ["true", "false", "Error", "undefined"],
    answer: "true",
    explanation: "[] is converted to '' then to 0."
  },

  {
    category: "JavaScript",
    type: "concept",
    question: "What is a closure?",
    code: `function outer(){
  let x = 10;
  return function(){
    console.log(x);
  }
}`,
    options: [
      "Function inside function",
      "Access to outer scope",
      "Callback",
      "Promise"
    ],
    answer: "Access to outer scope",
    explanation: "Closure allows access to outer variables."
  }

];