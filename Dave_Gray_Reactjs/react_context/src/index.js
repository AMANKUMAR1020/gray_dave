// import React from 'react';
// import ReactDOM from 'react-dom';
// import './index.css';
// import App from './App';
// import { BrowserRouter as Router, Route } from 'react-router-dom';

// ReactDOM.render(
//   <React.StrictMode>
//     <Router>
//       <Route path="/" component={App} />
//     </Router>
//   </React.StrictMode>,
//   document.getElementById('root')
// );







import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import { BrowserRouter as Router, Route } from 'react-router-dom';
import { StoreProvider } from 'easy-peasy';
import store from './Store';
ReactDOM.render(
  <React.StrictMode>
    <StoreProvider store={store}>
     <Router>
       <Route path="/" component={App} />
     </Router>
    </StoreProvider>
  </React.StrictMode>,
  document.getElementById('root')
);

