export const quizQuestions = [
{
id: 1,
category: "React",
question: "What is React primarily used for?",
options: ["Database management", "Building UI", "Server-side logic", "Networking"],
answer: "Building UI"
},
{
id: 2,
category: "React",
question: "What will this code output?\n\nconst [count, setCount] = useState(0);\nsetCount(count + 1);\nsetCount(count + 1);",
options: ["0", "1", "2", "Error"],
answer: "1"
},
{
id: 3,
category: "React",
question: "Which hook is used for side effects?",
options: ["useState", "useEffect", "useRef", "useMemo"],
answer: "useEffect"
},
{
id: 4,
category: "React",
question: "What is JSX?",
options: ["A database", "A syntax extension", "A server", "A CSS framework"],
answer: "A syntax extension"
},
{
id: 5,
category: "React",
question: "What does key prop do?",
options: ["Styling", "Unique identity for elements", "State update", "Event handling"],
answer: "Unique identity for elements"
},
{
id: 6,
category: "React",
question: "Output?\n\nconst [x,setX]=useState(5);\nsetX(x+1);\nconsole.log(x);",
options: ["5", "6", "undefined", "Error"],
answer: "5"
},
{
id: 7,
category: "React",
question: "Which hook stores mutable value?",
options: ["useState", "useEffect", "useRef", "useContext"],
answer: "useRef"
},
{
id: 8,
category: "React",
question: "React is a?",
options: ["Framework", "Library", "Language", "Database"],
answer: "Library"
},
{
id: 9,
category: "React",
question: "Which method is used to render React?",
options: ["ReactDOM.render", "render()", "display()", "mount()"],
answer: "ReactDOM.render"
},
{
id: 10,
category: "React",
question: "What is virtual DOM?",
options: ["Real DOM", "Copy of DOM", "Database", "API"],
answer: "Copy of DOM"
},
{
id: 11,
category: "React",
question: "Which hook is for state?",
options: ["useEffect", "useState", "useRef", "useMemo"],
answer: "useState"
},
{
id: 12,
category: "React",
question: "Output?\n\nconst arr=[1,2];\narr.push(3);\nconsole.log(arr);",
options: ["[1,2]", "[1,2,3]", "Error", "undefined"],
answer: "[1,2,3]"
},
{
id: 13,
category: "React",
question: "Props are?",
options: ["Mutable", "Immutable", "Functions", "Hooks"],
answer: "Immutable"
},
{
id: 14,
category: "React",
question: "Which hook runs after render?",
options: ["useState", "useEffect", "useRef", "useMemo"],
answer: "useEffect"
},
{
id: 15,
category: "React",
question: "What is lifting state?",
options: ["Deleting state", "Moving state up", "Adding state", "None"],
answer: "Moving state up"
},
{
id: 16,
category: "React",
question: "Output?\n\nconst [a,setA]=useState(1);\nsetA(a+1);\nsetA(a+2);",
options: ["2", "3", "1", "Error"],
answer: "3"
},
{
id: 17,
category: "React",
question: "Controlled component means?",
options: ["DOM controlled", "State controlled", "User controlled", "None"],
answer: "State controlled"
},
{
id: 18,
category: "React",
question: "Which hook optimizes performance?",
options: ["useState", "useMemo", "useEffect", "useRef"],
answer: "useMemo"
},
{
id: 19,
category: "React",
question: "Fragment is used to?",
options: ["Add DOM", "Avoid extra DOM", "Style", "Event"],
answer: "Avoid extra DOM"
},
{
id: 20,
category: "React",
question: "What is useContext?",
options: ["State", "Global state", "Local variable", "Loop"],
answer: "Global state"
},
{
id: 21,
category: "React",
question: "Output?\n\nconst [x,setX]=useState(0);\nsetTimeout(()=>setX(x+1),0);",
options: ["0", "1", "Error", "undefined"],
answer: "1"
},
{
id: 22,
category: "React",
question: "Which hook references DOM?",
options: ["useRef", "useState", "useEffect", "useMemo"],
answer: "useRef"
},
{
id: 23,
category: "React",
question: "What is reconciliation?",
options: ["DOM update process", "State reset", "Hook", "API"],
answer: "DOM update process"
},
{
id: 24,
category: "React",
question: "useEffect dependency [] means?",
options: ["Runs always", "Runs once", "Never runs", "Error"],
answer: "Runs once"
},
{
id: 25,
category: "React",
question: "Which hook for reducer?",
options: ["useState", "useReducer", "useEffect", "useMemo"],
answer: "useReducer"
},
{
id: 26,
category: "React",
question: "Output?\n\nconsole.log(typeof useState);",
options: ["function", "object", "string", "undefined"],
answer: "function"
},
{
id: 27,
category: "React",
question: "What is lazy loading?",
options: ["Load everything", "Load on demand", "Delete data", "Cache"],
answer: "Load on demand"
},
{
id: 28,
category: "React",
question: "Which improves performance?",
options: ["useEffect", "useMemo", "useState", "useRef"],
answer: "useMemo"
},
{
id: 29,
category: "React",
question: "What is hook rule?",
options: ["Call anywhere", "Call at top level", "Call in loop", "None"],
answer: "Call at top level"
},
{
id: 30,
category: "React",
question: "React updates are?",
options: ["Synchronous", "Asynchronous", "Blocking", "None"],
answer: "Asynchronous"
},
{
id: 31,
category: "JavaScript",
question: "What is the output?\n\nconsole.log(typeof null);",
options: ["null", "object", "undefined", "number"],
answer: "object"
},
{
id: 32,
category: "JavaScript",
question: "Which keyword declares a block-scoped variable?",
options: ["var", "let", "const", "both let and const"],
answer: "both let and const"
},
{
id: 33,
category: "JavaScript",
question: "Output?\n\nconsole.log(1 + '2' + 3);",
options: ["123", "6", "15", "Error"],
answer: "123"
},
{
id: 34,
category: "JavaScript",
question: "What is closure?",
options: ["Function with preserved scope", "Loop", "Object", "Array"],
answer: "Function with preserved scope"
},
{
id: 35,
category: "JavaScript",
question: "Output?\n\nconsole.log([] + []);",
options: ["[]", "''", "0", "Error"],
answer: "''"
},
{
id: 36,
category: "JavaScript",
question: "Which is NOT primitive?",
options: ["String", "Number", "Object", "Boolean"],
answer: "Object"
},
{
id: 37,
category: "JavaScript",
question: "Output?\n\nconsole.log(2 == '2');",
options: ["true", "false", "Error", "undefined"],
answer: "true"
},
{
id: 38,
category: "JavaScript",
question: "Output?\n\nconsole.log(2 === '2');",
options: ["true", "false", "Error", "undefined"],
answer: "false"
},
{
id: 39,
category: "JavaScript",
question: "What is NaN?",
options: ["Number", "Not a number", "String", "Boolean"],
answer: "Number"
},
{
id: 40,
category: "JavaScript",
question: "Output?\n\nconsole.log(typeof NaN);",
options: ["number", "NaN", "undefined", "object"],
answer: "number"
},
{
id: 41,
category: "JavaScript",
question: "Which method converts JSON to object?",
options: ["JSON.parse()", "JSON.stringify()", "parseJSON()", "toObject()"],
answer: "JSON.parse()"
},
{
id: 42,
category: "JavaScript",
question: "Output?\n\nconsole.log(0 == false);",
options: ["true", "false", "Error", "undefined"],
answer: "true"
},
{
id: 43,
category: "JavaScript",
question: "Output?\n\nconsole.log(0 === false);",
options: ["true", "false", "Error", "undefined"],
answer: "false"
},
{
id: 44,
category: "JavaScript",
question: "What is hoisting?",
options: ["Moving declarations to top", "Looping", "Calling function", "None"],
answer: "Moving declarations to top"
},
{
id: 45,
category: "JavaScript",
question: "Output?\n\nvar a = 10;\nfunction test(){ console.log(a); var a = 5; }\ntest();",
options: ["10", "5", "undefined", "Error"],
answer: "undefined"
},
{
id: 46,
category: "JavaScript",
question: "Which method adds element at end?",
options: ["push()", "pop()", "shift()", "unshift()"],
answer: "push()"
},
{
id: 47,
category: "JavaScript",
question: "Output?\n\nconsole.log([1,2,3].map(x => x * 2));",
options: ["[2,4,6]", "[1,2,3]", "[3,6,9]", "Error"],
answer: "[2,4,6]"
},
{
id: 48,
category: "JavaScript",
question: "Which method removes last element?",
options: ["pop()", "push()", "shift()", "splice()"],
answer: "pop()"
},
{
id: 49,
category: "JavaScript",
question: "Output?\n\nconsole.log('5' - 2);",
options: ["3", "52", "NaN", "Error"],
answer: "3"
},
{
id: 50,
category: "JavaScript",
question: "What is event loop?",
options: ["Handles async tasks", "Loop", "Array method", "None"],
answer: "Handles async tasks"
},
{
id: 51,
category: "JavaScript",
question: "Output?\n\nsetTimeout(()=>console.log('A'),0);\nconsole.log('B');",
options: ["A B", "B A", "Only A", "Error"],
answer: "B A"
},
{
id: 52,
category: "JavaScript",
question: "Which creates promise?",
options: ["new Promise()", "Promise.create()", "makePromise()", "None"],
answer: "new Promise()"
},
{
id: 53,
category: "JavaScript",
question: "Output?\n\nconsole.log(typeof undefined);",
options: ["undefined", "object", "string", "number"],
answer: "undefined"
},
{
id: 54,
category: "JavaScript",
question: "Which method merges arrays?",
options: ["concat()", "push()", "join()", "slice()"],
answer: "concat()"
},
{
id: 55,
category: "JavaScript",
question: "Output?\n\nconsole.log([1,2,3].length);",
options: ["3", "2", "1", "0"],
answer: "3"
},
{
id: 56,
category: "JavaScript",
question: "Which keyword for async?",
options: ["async", "await", "promise", "both async and await"],
answer: "both async and await"
},
{
id: 57,
category: "JavaScript",
question: "Output?\n\nconsole.log(!!0);",
options: ["true", "false", "0", "Error"],
answer: "false"
},
{
id: 58,
category: "JavaScript",
question: "Output?\n\nconsole.log(!!1);",
options: ["true", "false", "1", "Error"],
answer: "true"
},
{
id: 59,
category: "JavaScript",
question: "Which method converts object to JSON?",
options: ["JSON.stringify()", "JSON.parse()", "toJSON()", "convert()"],
answer: "JSON.stringify()"
},
{
id: 60,
category: "JavaScript",
question: "Output?\n\nconsole.log('Hello'.toUpperCase());",
options: ["HELLO", "hello", "Error", "Hello"],
answer: "HELLO"
},
{
id: 61,
category: "Algorithms",
question: "What is time complexity of binary search?",
options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
answer: "O(log n)"
},
{
id: 62,
category: "Algorithms",
question: "Which data structure uses FIFO?",
options: ["Stack", "Queue", "Tree", "Graph"],
answer: "Queue"
},
{
id: 63,
category: "Algorithms",
question: "Output?\n\nlet arr = [1,2,3];\narr.reverse();\nconsole.log(arr);",
options: ["[1,2,3]", "[3,2,1]", "[2,3,1]", "Error"],
answer: "[3,2,1]"
},
{
id: 64,
category: "Algorithms",
question: "Time complexity of linear search?",
options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
answer: "O(n)"
},
{
id: 65,
category: "Algorithms",
question: "Which is LIFO?",
options: ["Queue", "Stack", "Tree", "Graph"],
answer: "Stack"
},
{
id: 66,
category: "Algorithms",
question: "Output?\n\nlet a=[1,2,3];\na.pop();\nconsole.log(a);",
options: ["[1,2,3]", "[1,2]", "[2,3]", "Error"],
answer: "[1,2]"
},
{
id: 67,
category: "Algorithms",
question: "Best case of quicksort?",
options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
answer: "O(n log n)"
},
{
id: 68,
category: "Algorithms",
question: "Which algorithm uses divide and conquer?",
options: ["Bubble sort", "Merge sort", "Linear search", "Selection sort"],
answer: "Merge sort"
},
{
id: 69,
category: "Algorithms",
question: "Output?\n\nlet arr=[5,1,3];\narr.sort();\nconsole.log(arr);",
options: ["[1,3,5]", "[5,1,3]", "[3,1,5]", "Error"],
answer: "[1,3,5]"
},
{
id: 70,
category: "Algorithms",
question: "Worst case of bubble sort?",
options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
answer: "O(n²)"
},
{
id: 71,
category: "Algorithms",
question: "Which DS uses recursion?",
options: ["Stack", "Queue", "Array", "Graph"],
answer: "Stack"
},
{
id: 72,
category: "Algorithms",
question: "Output?\n\nfunction f(n){ if(n==0) return 1; return n*f(n-1);} console.log(f(3));",
options: ["6", "3", "1", "Error"],
answer: "6"
},
{
id: 73,
category: "Algorithms",
question: "What is space complexity?",
options: ["Time used", "Memory used", "Steps", "None"],
answer: "Memory used"
},
{
id: 74,
category: "Algorithms",
question: "Which is fastest search?",
options: ["Linear", "Binary", "Bubble", "DFS"],
answer: "Binary"
},
{
id: 75,
category: "Algorithms",
question: "Output?\n\nlet x=[1,2];\nx.unshift(0);\nconsole.log(x);",
options: ["[1,2]", "[0,1,2]", "[2,1]", "Error"],
answer: "[0,1,2]"
},
{
id: 76,
category: "Algorithms",
question: "Which sorting is stable?",
options: ["Quick sort", "Merge sort", "Heap sort", "Selection"],
answer: "Merge sort"
},
{
id: 77,
category: "Algorithms",
question: "Time complexity of insertion sort worst case?",
options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"],
answer: "O(n²)"
},
{
id: 78,
category: "Algorithms",
question: "Output?\n\nlet arr=[10,20,30];\nconsole.log(arr.indexOf(20));",
options: ["1", "2", "0", "-1"],
answer: "1"
},
{
id: 79,
category: "Algorithms",
question: "Which DS is used in BFS?",
options: ["Stack", "Queue", "Array", "Tree"],
answer: "Queue"
},
{
id: 80,
category: "Algorithms",
question: "Which DS is used in DFS?",
options: ["Queue", "Stack", "Heap", "Tree"],
answer: "Stack"
},
{
id: 81,
category: "Algorithms",
question: "Output?\n\nconsole.log(Math.max(1,5,3));",
options: ["1", "5", "3", "Error"],
answer: "5"
},
{
id: 82,
category: "Algorithms",
question: "Which algorithm finds shortest path?",
options: ["DFS", "BFS", "Dijkstra", "Bubble"],
answer: "Dijkstra"
},
{
id: 83,
category: "Algorithms",
question: "Time complexity of accessing array?",
options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
answer: "O(1)"
},
{
id: 84,
category: "Algorithms",
question: "Output?\n\nlet s=[1,2,3];\ns.shift();\nconsole.log(s);",
options: ["[2,3]", "[1,2]", "[1,3]", "Error"],
answer: "[2,3]"
},
{
id: 85,
category: "Algorithms",
question: "Which is non-linear DS?",
options: ["Array", "Linked List", "Tree", "Queue"],
answer: "Tree"
},
{
id: 86,
category: "Algorithms",
question: "What is recursion?",
options: ["Loop", "Function calling itself", "Condition", "None"],
answer: "Function calling itself"
},
{
id: 87,
category: "Algorithms",
question: "Output?\n\nfunction sum(n){return n*(n+1)/2;} console.log(sum(4));",
options: ["10", "8", "6", "Error"],
answer: "10"
},
{
id: 88,
category: "Algorithms",
question: "Which is best case of linear search?",
options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
answer: "O(1)"
},
{
id: 89,
category: "Algorithms",
question: "Which sorting has worst O(n log n)?",
options: ["Merge sort", "Quick sort", "Bubble", "Insertion"],
answer: "Merge sort"
},
{
id: 90,
category: "Algorithms",
question: "Output?\n\nconsole.log([3,1,2].sort());",
options: ["[1,2,3]", "[3,1,2]", "[2,1,3]", "Error"],
answer: "[1,2,3]"
}
];