import { useState, useReducer, useRef, createContext, useContext } from "react";

// 1. Login Toggle
// 1 conditional redering question

// function App() {
//   const age = 17;
//   return (
//     <div className="App">
//       <h1>React Practical</h1>
//       {age >= 18 ? <h2>you are eligible for voting</h2> : <h2>Sorry, you are not eligible for voting</h2>}
//     </div>
//   )
// }

// export default App;

//2 & 3. mapping & styling question

// function App() {
//   const students = [
//     { id: 17, name: "John Doe", marks: 85 },
//     { id: 18, name: "Jane Smith", marks: 92 },
//     { id: 19, name: "Alice Johnson", marks: 78 }
//   ];
//   return (
//     <div className="App">
//       <h1>Student List</h1>
//       <ul>
//         {students.map(student => (
//           <li key={student.id}> {student.name} - Marks: {student.marks}
//           <span style={{ color: student.marks >= 90 ? 'green' : 'red' }}>
//             {student.marks >= 90 ? ' (Excellent)' : ' (Needs Improvement)'}
//           </span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default App;


//4. events and event properties question

// function StudentCard({ name, marks, onShow }) {
//   const [show, setShow] = useState(false);

//   return (
//     <li>
//       <h3>{name}</h3>
//       {show && <p>Marks: {marks}</p>}
//       <button onClick={() => setShow(!show)}>
//       {show ? 'Hide Marks' : 'Show Marks'}
//       </button>
//     </li>
//   );
// }

// function App() {
//   const students = [
//     { id: 17, name: "John Doe", marks: 85 },
//     { id: 18, name: "Jane Smith", marks: 92 },
//     { id: 19, name: "Alice Johnson", marks: 78 }
//   ];

//   return (
//     <div>
//       <h1>Student List</h1>
//       <ul>
//         {students.map(student => (
//           <StudentCard key={student.id} name={student.name} marks={student.marks} />
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;


//question 5. state and batching question
// function App() {
//   const [count, setCount] = useState(0);

  
//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       <button onClick={() => setCount(count + 1)}>
//         +1
//       </button>
//       <button onClick={() => setCount(count - 1)} disabled={count === 0}>
//         -1
//       </button>
//       <button onClick={() => setCount(count * 2)}>
//         Double
//       </button>
//       <button onClick={() => setCount(count + 3)}>
//         +3
//       </button>
//       <button onClick={() => setCount(0)}>
//         Reset
//       </button>
//     </div>
//   );
// }
// export default App;



//question 6. todo list question
// function App(){
//   const[text,setText]=useState("");
//   const[todos,setTodos]=useState([]);

//   const addTodo = () => {
//     if (text.trim() === "") return;   
//     setTodos([...todos, text]);       
//     setText("");                      
//   };

//   const deleteTodo=(index)=>{
//     const newTodos=[...todos];
//     newTodos.splice(index,1);
//     setTodos(newTodos);
//   }

//   return(
//     <div>
//       <h1>Todo List</h1>
//       <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
//       <button onClick={()=>setTodos([...todos, text])}>Add Todo</button>
//       <ul>
//         {todos.map((todo, index) => (
//           <li key={index}>
//             {todo} <button onClick={() => deleteTodo(index)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
// export default App;



// function App() {
//   const [login, setLogin] = useState(false);
//   const products = [
//     { id: 1, name: "mobile", price: 100000 },
//     { id: 2, name: "laptop", price: 50000 },
//     { id: 3, name: "tablet", price: 30000 },
//     { id: 4, name: "watch", price: 2000 },
//     { id: 5, name: "headphones", price: 1500 },
//   ];
//   const[count, setCount] = useState(0);
//   return(
//     <div>
//       <h1>My App</h1>
//       <button onClick={() => setLogin(!login)}> &&
//         {login ? 'Logout' : 'Login'}
//       </button>
//       {login && <h2>dashboard</h2>}
//       <h2>products list</h2>
//       <ul>
//         {products.map(product => (
//           <li key={product.id}>
//             <h3>{product.name}</h3>
//             <p>Price: ${product.price}</p>
//           </li>
//         ))}
//       </ul>
//       <h3>set count</h3>
//       <p>Count: {count}</p>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <p>Count: {count}</p>
//       <button onClick={() => setCount(count - 1)} disabled={count === 0}>
//         Decrement
//       </button>
//     </div>
//   );
// }

// export default App;


// 1. Login Toggle
function Login() {
  const [login, setLogin] = useState(false);
  return (
    <div>
      <button onClick={() => setLogin(!login)}>{login ? "Logout" : "Login"}</button>
      {login && <h3>Dashboard</h3>}
    </div>
  );
}

// 2. Product List
const products = [
  { id: 1, name: "Mobile", price: 10000 },
  { id: 2, name: "Laptop", price: 50000 },
  { id: 3, name: "Watch", price: 2000 },
  { id: 4, name: "Mouse", price: 400 },
  { id: 5, name: "Cable", price: 150 },
];

function Products() {
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id} style={{ color: p.price > 500 ? "red" : "green" }}>
          {p.name}: ₹{p.price}
        </li>
      ))}
    </ul>
  );
}

// 3. Counter
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>-1</button>
      <button onClick={() => setCount(count + 5)}>+5</button>
      <button onClick={() => setCount(count * 2)}>Double</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// 4. Todo
function Todo() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text }]);
    setText("");
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <p>કુલ કામ: {todos.length}</p>
      {todos.length === 0 && <p>કોઈ કામ નથી</p>}
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            {t.text}{" "}
            <button onClick={() => setTodos(todos.filter((x) => x.id !== t.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 5. Lifting State
function InputBox({ value, onChange }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}

function Preview({ text }) {
  return <p>તમે લખ્યું: {text}</p>;
}

function Lifting() {
  const [text, setText] = useState("");
  return (
    <div>
      <InputBox value={text} onChange={setText} />
      <Preview text={text} />
    </div>
  );
}

// 6. Registration Form
const empty = { name: "", email: "", password: "", city: "Surat", agree: false };

function RegisterForm() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setMessage("નામ લખો");
    if (!form.email.includes("@")) return setMessage("સાચો email લખો");
    if (form.password.length < 6) return setMessage("Password માં 6 અક્ષર જોઈએ");
    if (!form.agree) return setMessage("Terms સ્વીકારો");
    setMessage("Registration સફળ!");
    setForm(empty);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
      <select name="city" value={form.city} onChange={handleChange}>
        <option>Surat</option>
        <option>Ahmedabad</option>
      </select>
      <label>
        <input name="agree" type="checkbox" checked={form.agree} onChange={handleChange} /> I agree
      </label>
      <button>Register</button>
      <p>{message}</p>
    </form>
  );
}

// 7. Cart
function reducer(qty, action) {
  switch (action.type) {
    case "add": return qty + 1;
    case "remove": return Math.max(0, qty - 1);
    case "reset": return 0;
    default: return qty;
  }
}

function Cart() {
  const [qty, dispatch] = useReducer(reducer, 0);
  return (
    <div>
      <p>Quantity: {qty}</p>
      <button onClick={() => dispatch({ type: "add" })}>+</button>
      <button onClick={() => dispatch({ type: "remove" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

// 8. Theme + Focus
const ThemeContext = createContext(null);

function ThemeBox() {
  const { dark, setDark } = useContext(ThemeContext);
  const inputRef = useRef(null);

  return (
    <div style={{ background: dark ? "black" : "white", color: dark ? "white" : "black", padding: 10 }}>
      <button onClick={() => setDark(!dark)}>Theme બદલો</button>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  );
}

function Theme() {
  const [dark, setDark] = useState(false);
  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <ThemeBox />
    </ThemeContext.Provider>
  );
}

// બધું અહીં
function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>1. Login</h2> <Login />
      <h2>2. Products</h2> <Products />
      <h2>3. Counter</h2> <Counter />
      <h2>4. Todo</h2> <Todo />
      <h2>5. Lifting State</h2> <Lifting />
      <h2>6. Form</h2> <RegisterForm />
      <h2>7. Cart</h2> <Cart />
      <h2>8. Theme + Focus</h2> <Theme />
    </div>
  );
}

export default App;