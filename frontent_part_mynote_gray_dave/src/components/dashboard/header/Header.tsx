import React, { useState } from 'react';
import { FaBell, FaSun, FaMoon, FaUser } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import type { HeaderProps } from '../../../interfaces/HeaderProps';
import Login from '../../auth/Login';
import { logout } from '../../../features/counter/authSlice';

/* ================= TYPES ================= */

interface RightActionItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  onClick: () => void;
}

/* ================= HEADER ================= */

const Header: React.FC<HeaderProps> = ({
  searchTerm,
  setSearchTerm,
}) => {
  const dispatch = useDispatch();
  const username = useSelector((state: any) => state.auth.username);

  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
    document.documentElement.classList.toggle('dark');
  };

  const handleUserClick = () => {
    if (!username) {
      setShowLogin(true);
    } else {
      setMenuOpen((prev) => !prev);
    }
  };

  const rightActions: RightActionItem[] = [
    {
      id: '1',
      name: 'notification',
      icon: <FaBell className="w-5 h-5" />,
      onClick: () => console.log('Notification clicked'),
    },
    {
      id: '2',
      name: 'theme',
      icon: darkMode ? <FaSun /> : <FaMoon />,
      onClick: toggleTheme,
    },
    {
      id: '3',
      name: 'user',
      icon: <FaUser />,
      onClick: handleUserClick,
    },
  ];

  return (
    <>
      <header className="relative bg-white dark:bg-gray-800 border-b px-6 py-4 flex items-center justify-between">
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <RightAction actions={rightActions} />
        
        {/* USER DROPDOWN */}
        {menuOpen && username && (
          <div className="absolute right-6 top-16 bg-white dark:bg-gray-700 shadow-lg rounded-xl w-40 z-50">
            <button
              onClick={() => {
                dispatch(logout());
                setMenuOpen(false);
              }}
              className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-600 rounded-xl"
            >
              Logout
            </button>
          </div>
        )}
      </header>

      {/* LOGIN MODAL */}
      {showLogin && <Login />}
    </>
  );
};

/* ================= SEARCH ================= */

function Search({
  searchTerm,
  setSearchTerm,
}: {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <div className="flex-1 max-w-md mx-4">
      <input
        type="text"
        placeholder="Search destinations..."
        className="w-full px-4 py-3 rounded-xl border dark:bg-gray-700"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

/* ================= RIGHT ACTIONS ================= */

function RightAction({ actions }: { actions: RightActionItem[] }) {
  return (
    <div className="flex items-center space-x-4">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={action.onClick}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label={action.name}
        >
          {action.icon}
        </button>
      ))}
    </div>
  );
}

export default Header;




















// import React, { useState } from 'react';
// import { FaBell, FaSun, FaMoon, FaUser } from 'react-icons/fa';
// import type { HeaderProps } from '../../../interfaces/HeaderProps';
// import { useDispatch, useSelector } from 'react-redux';
// import Login from '../../auth/Login';
// import { logout } from '../../../features/counter/authSlice';

// /* ================= TYPES ================= */

// interface RightActionItem {
//   id: string;
//   name: string;
//   icon: React.ReactNode;
//   onClick: () => void;
//   active?: boolean;
// }

// /* ================= HEADER ================= */

// const Header: React.FC<HeaderProps> = ({
//   searchTerm,
//   setSearchTerm,
// }) => {
//   const [darkMode, setDarkMode] = useState<boolean>(false);
//   const [menubar, setMenubar] = useState<boolean>(false);
//   const username = useSelector((state:any)=> state.auth.username)

//   const toggleTheme = () => {
//     setDarkMode(!darkMode);
//     document.documentElement.classList.toggle('dark');
//   };

//   const loginHandle = () =>{
//     console.log(username)
//     if(!username){
//       return <Login/>
//     }else{
//       setMenubar(!menubar);
//     }
//   }

//   const rightActions: RightActionItem[] = [
//     {
//       id: '1',
//       name: 'notification',
//       icon: <FaBell className="w-5 h-5" />,
//       onClick: () => console.log('Notification clicked'),
//       active: true,
//     },
//     {
//       id: '2',
//       name: 'theme',
//       icon: darkMode ? (
//         <FaSun className="w-5 h-5" />
//       ) : (
//         <FaMoon className="w-5 h-5" />
//       ),
//       onClick: toggleTheme,
//       active: true,
//     },
//     {
//       id: '3',
//       name: 'login',
//       icon: <HeaderLoginIcon menu={menubar}/>,
//       onClick: loginHandle,
//       active: true,
//     },
//   ];

//   return (
//     <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
//       <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
//       <RightAction actions={rightActions} />
//     </header>
//   );
// };

// /* ================= SEARCH ================= */

// function Search({
//   searchTerm,
//   setSearchTerm,
// }: {
//   searchTerm: string;
//   setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
// }) {
//   return (
//     <div className="flex-1 max-w-md mx-4">
//       <div className="relative">
//         <input
//           type="text"
//           placeholder="Search destinations..."
//           className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//         <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//           <svg
//             className="h-5 w-5 text-gray-400"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//             />
//           </svg>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ================= RIGHT ACTIONS ================= */

// function RightAction({ actions }: { actions: RightActionItem[] }) {
//   return (
//     <div className="flex items-center space-x-4">
//       {actions.map((action) =>
//         action.active ? (
//           <button
//             key={action.id}
//             onClick={action.onClick}
//             className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
//             aria-label={action.name}
//           >
//             {action.icon}
//           </button>
//         ) : null
//       )}
//     </div>
//   );
// }

// function HeaderLoginIcon({ menu }: { menu: boolean }){
//   const dispatch = useDispatch();

//   return (<>
//     <FaUser className="w-5 h-5" />
//     {menu && 
//       <div>
//         <button onClick={()=>dispatch(logout())}>logout</button>
//       </div>
//     }
//   </>)
// }

// export default Header;














// import React from 'react';
// import { FaBell, FaSun, FaMoon } from 'react-icons/fa';
// import type { HeaderProps } from '../../../interfaces/HeaderProps';

// interface RightAction {
//   id:string;
//   name:string;
//   icon:string;
//   fun:()=>void;
//   comp:React.Component;
//   active:boolean;
// }

// const rightAction = [
//   {
//     id:"1",
//     name:"notification",
//     icon:<FaBell className="w-5 h-5" />,
//     fun:()=>{console.log("notification is called")},
//     comp: <FaBell/>,
//     active:true
//   },
//   {
//     id:"2",
//     name:"nightmood",
//     icon:<FaSun className="w-5 h-5 dark:hidden" />,
//     fun:()=>{console.log("nightmood is called")},
//     comp: <FaSun/>,
//     active:true,
//   },
//   {
//     id:"3",
//     name:"daymood",
//     icon:<FaMoon className="w-5 h-5 hidden dark:block" />,
//     fun:()=>{console.log("daymood is called")},
//     comp: <FaMoon/>,
//     active:false
//   },
//   {
//     id:"4",
//     name:"login",
//     icon:"😄",
//     fun:()=>{console.log("login is called")},
//     comp: <FaMoon/>,
//     active:false
//   },
//     {
//     id:"5",
//     name:"unknown",
//     icon:"👤",
//     fun:()=>{console.log("unknown is called")},
//     comp: <FaMoon/>,
//     active:false
//   },
// ]

// const Header: React.FC<HeaderProps> = ({ 
//   searchTerm, 
//   setSearchTerm 
// }) => {
//   return (
//     <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
      
//       {/* Search */}
//       <Search 
//         searchTerm={searchTerm}
//         setSearchTerm={setSearchTerm}
//       />
      
//       {/* Right actions */}
//       <RightAction/>
//     </header>
//   );
// };

// function Search({searchTerm, setSearchTerm }:{searchTerm:string, setSearchTerm:React.Dispatch<React.SetStateAction<string>> }){
//   return(
//       <div className="flex-1 max-w-md mx-4">
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Search destinations..."
//             className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//             <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//             </svg>
//           </div>
//         </div>
//       </div>
//     )
// }

// function RightAction(){
//   return(
//       <div className="flex items-center space-x-4">
//         {
//           rightAction.map((val:RightAction)=>
//             <button
//             key={val.id}
//             onClick={()=>{val.fun}}
//             className=" `${hidden && !val.active}`p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 relative" aria-label="Notifications">
//               {val.icon}
//             </button>
//           )
//         }
//       </div>
//     )
// }


// export default Header;
