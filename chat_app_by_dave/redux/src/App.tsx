import { useState } from 'react';
import { useDispatch } from "react-redux";
import './App.css';
import { Link } from "react-router";  // Fixed import

function App() {
  return (
    <>
      <p>Don't have account?</p>
      <button>
        <Link to="/login">Login</Link>
      </button>
      <button>
        <Link to="/signin">Signin</Link>  {/* Matches router path */}
      </button>
      
      {/* Rest of your content */}
      <div className="text-3xl font-bold underline">Hello world!</div>
      {/* ... other content ... */}
    </>
  );
}

export default App;





// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import { pokemonApi } from './services/pokemon';
// import { useDispatch } from "react-redux";
// import { Link } from "react-router";

// function App() {
//   const [count_default, setCount_default] = useState(0)
//   const dispatch = useDispatch();

//   return (
//     <>

//       <p>Don't having account</p>
//       <button>
//         <Link to="/login">Login again</Link>
//       </button>

//       <button>
//         <Link to="/signin">Signin here</Link>
//       </button>

//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//          <div className="text-3xl font-bold underline">
//           Hello world!
//         </div>

//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount_default((count_default) => count_default + 1)}>
//           count is {count_default}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//       <button onClick={() => dispatch(pokemonApi.util.resetApiState())}>
//         Reset API State
//       </button>
//     </>
//   )
// }

// export default App
