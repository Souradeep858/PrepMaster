export const concepts = [
  {
    title: "useState",
    desc: "Manage state in functional components",
    detail:
      "useState is a React Hook that allows functional components to store and manage state. It returns a state variable and a setter function. Updating the state triggers a re-render, making UI dynamic and interactive.",
    useCase:
      "Used in forms, counters, toggles, user inputs, and dynamic UI updates.",
    code: `const [count, setCount] = useState(0);
setCount(count + 1);`
  },
  {
    title: "useEffect",
    desc: "Handle side effects",
    detail:
      "useEffect is used to handle side effects like API calls, subscriptions, and DOM updates. It runs after rendering and depends on the dependency array.",
    useCase:
      "Fetching APIs, event listeners, updating DOM manually.",
    code: `useEffect(() => {
  console.log("Mounted");
}, []);`
  },
  {
    title: "Props",
    desc: "Pass data between components",
    detail:
      "Props are inputs passed from parent to child components. They are read-only and help in making reusable components.",
    useCase:
      "Reusable UI components and data sharing.",
    code: `<Child name="John" />`
  },
  {
    title: "useRef",
    desc: "Access DOM without re-render",
    detail:
      "useRef stores mutable values that don’t trigger re-render. Often used to directly access DOM elements.",
    useCase:
      "Focus inputs, store previous values.",
    code: `const ref = useRef();
ref.current.focus();`
  },
  {
    title: "Conditional Rendering",
    desc: "Render UI based on condition",
    detail:
      "React allows rendering components conditionally using ternary or logical operators.",
    useCase:
      "Show/hide UI, login/logout states.",
    code: `{isLogged ? <Home/> : <Login/>}`
  },
  {
    title: "useMemo",
    desc: "Optimize expensive calculations",
    detail:
      "useMemo caches computed values and recomputes only when dependencies change.",
    useCase:
      "Performance optimization.",
    code: `const value = useMemo(()=>compute(),[dep]);`
  },
  {
    title: "useCallback",
    desc: "Memoize functions",
    detail:
      "useCallback prevents unnecessary function recreation, improving performance.",
    useCase:
      "Passing stable functions to child components.",
    code: `const fn = useCallback(()=>{},[]);`
  },
  {
    title: "Keys in React",
    desc: "Identify list elements",
    detail:
      "Keys help React identify which items changed, improving rendering performance.",
    useCase:
      "Rendering lists using map().",
    code: `{items.map(i => <li key={i.id}>{i.name}</li>)}`
  },

  {
    title: "Closure",
    desc: "Access outer scope variables",
    detail:
      "Closure allows a function to access variables from its outer scope even after execution.",
    useCase:
      "Private variables, callbacks.",
    code: `function outer(){
 let x=10;
 return ()=>console.log(x);
}`
  },
  {
    title: "Hoisting",
    desc: "Declarations moved to top",
    detail:
      "Variables and functions are moved to top during compilation. var becomes undefined.",
    useCase:
      "Understanding execution order.",
    code: `console.log(a);
var a = 5;`
  },
  {
    title: "Event Loop",
    desc: "Handles async operations",
    detail:
      "Event loop manages async tasks using call stack and queue ensuring non-blocking execution.",
    useCase:
      "Async JS execution understanding.",
    code: `console.log("A");
setTimeout(()=>console.log("B"),0);
console.log("C");`
  },
  {
    title: "Promise",
    desc: "Async handling",
    detail:
      "Promise represents future value with states: pending, fulfilled, rejected.",
    useCase:
      "API calls, async operations.",
    code: `fetch(url).then(res=>res.json());`
  },
  {
    title: "Debouncing",
    desc: "Limit function calls",
    detail:
      "Debouncing delays execution to reduce frequent calls.",
    useCase:
      "Search input optimization.",
    code: `let t;
function d(fn,delay){
 clearTimeout(t);
 t=setTimeout(fn,delay);
}`
  },
  {
    title: "this Keyword",
    desc: "Execution context",
    detail:
      "this refers to execution context. In objects, it refers to the object.",
    useCase:
      "OOP, event handling.",
    code: `const obj={name:"A",get(){console.log(this.name)}}`
  },
  {
    title: "Arrow Functions",
    desc: "Short syntax functions",
    detail:
      "Arrow functions provide concise syntax and don’t bind this.",
    useCase:
      "Callbacks, array methods.",
    code: `const add=(a,b)=>a+b;`
  },
  {
    title: "Destructuring",
    desc: "Extract values",
    detail:
      "Destructuring extracts values from arrays/objects easily.",
    useCase:
      "Cleaner code.",
    code: `const {name}=obj;`
  },

  {
    title: "Recursion",
    desc: "Function calls itself",
    detail:
      "Recursion solves problems by breaking into smaller subproblems.",
    useCase:
      "Factorial, tree traversal.",
    code: `function fact(n){
 return n===1?1:n*fact(n-1);
}`
  },
  {
    title: "Binary Search",
    desc: "Search in sorted array",
    detail:
      "Efficient searching algorithm with O(log n).",
    useCase:
      "Search optimization.",
    code: `while(l<=r){
 let m=Math.floor((l+r)/2);
}`
  },
  {
    title: "Two Pointer",
    desc: "Optimize array problems",
    detail:
      "Two pointers reduce time complexity in many problems.",
    useCase:
      "Sorting, searching.",
    code: `let l=0,r=arr.length-1;`
  },
  {
    title: "Sliding Window",
    desc: "Optimize subarrays",
    detail:
      "Sliding window avoids nested loops.",
    useCase:
      "Subarray problems.",
    code: `for(let i=0;i<n;i++){}`
  }
];