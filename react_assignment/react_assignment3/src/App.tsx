import './App.css';
import { NavMain } from './components/nav-main';
import { FaHome } from 'react-icons/fa';

function App() {
  const navItems = [
    {
      title: "Home",
      url: "/home",
      icon: FaHome
    }
  ];

  return (
    <div className="bg-slate-100 w-full">
      <div className="flex flex-row text-black">
        <NavMain items={navItems} />
      </div>
    </div>
  );
}

export default App;
