import './App.css';
import { Provider } from 'react-redux';
import { store } from './app/store';
import Dashboard from './components/Dashboard';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Create from './components/Create';
import Users from './components/Users';
import User from './components/User';
import IncrementDecrement from './components/IncrementDecrement';
import Card from './components/Card';
import EditUser from './components/EditUser';
import Pokemon from './components/Pokemon';
import PokemonCategory from './components/PokemonCategory';

function App() {
  return (
    <Provider store={store}>
      <Routes>
         <Route path="/" element={<Dashboard/>}>
          <Route index element={<IncrementDecrement/>}/>
          
          <Route path="home">
            <Route index element={<Home/>}/>
            <Route path=":name" element={<Card/>}/>          
          </Route>

          <Route path="create">
            <Route index element={<Create/>}/>
          </Route>
          
          <Route path="users">
            <Route index element={<Users/>}/>
            <Route path=":id" element={<User/>}/>
            <Route path="edit/:id" element={<EditUser/>}/>
          </Route>

          <Route path="pokemon">
            <Route index element={<Pokemon/>}></Route>
            <Route path=':param' element={<PokemonCategory/>}/>
          </Route>
        </Route>
      </Routes>
    </Provider>
  );
}

export default App;
