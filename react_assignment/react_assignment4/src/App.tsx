import './App.css'
import { NavMain } from './components/nav-main'
import { Home } from 'lucide-react' // ✅ example Lucide icon

function App() {
  const navItems = [
    {
      title: "Home",
      url: "/home",
      icon: Home,        // ✅ LucideIcon component
      isActive: true,
      items: [           // optional dropdown items
        { title: "Subitem", url: "/home/sub" }
      ]
    }
  ];

  return (
    <>
      <NavMain items={navItems} /> {/* ✅ pass items prop */}
    </>
  )
}

export default App
