// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


// App.js
import Home from "./pages/Home";
import { useSelector } from "react-redux";

function App() {
  const { darkMode } = useSelector((state) => state.mode);
  return (
    <div className={`transition-all 
                     duration-500 
                     ease-in-out 
                     ${darkMode ? 
                     "bg-black text-white" : 
                     "bg-white text-black"}`}>
      <Home />
    </div>
)}
export default App;