import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router'
import Index from './components/dashboard'
import AuthLayout from './components/auth/AuthLayout'
import PackageIndex from './components/package/PackageIndex'
import HotelIndex from './components/hotel/HotelIndex'
import VehicleIndex from './components/vehicle/VehicleIndex'
import ReviewIndex from './components/review/ReviewIndex'
import Layout from './components/dashboard/Layout'
import HotelsGrid from './components/hotel/Hotels'
import AdminIndex from './components/admin/AdminIndex'
import './App.css'
import Hotels from './components/hotel/Hotels'
import HotelById from './components/hotel/HotelById'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthLayout />}>
          <Route element={<Layout />}>

            {/* Dashboard */}
            <Route index element={<Index />} />
            
            {/* Admin */}
            <Route path="admin" element={<AdminIndex/>} />

            {/* Hotels */}
            <Route path="hotels" element={<HotelIndex />} />
            <Route path="hotels/:locationofhotels" element={<Hotels/>} />
            <Route path="hotels/:locationofhotels/:id" element={<HotelById/>} />
            
            {/* Packages */}
            <Route path="packages" element={<PackageIndex />} />
            <Route path="packages/:id" element={<HotelById />} />
            
            {/* Vehicles */}
            <Route path="vehicles" element={<VehicleIndex />} />
            <Route path="vehicles/:id" element={<HotelById />} />
            
            {/* Reviews */}
            <Route path="reviews" element={<ReviewIndex />} />
            
            {/* Redirect fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  )
}

export default App















// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import { Route, Routes } from 'react-router'
// import viteLogo from '/vite.svg'
// import Index from './components/dashboard'
// import AuthLayout from './components/auth/AuthLayout'
// import PackageIndex from './components/package/PackageIndex'
// import HotelIndex from './components/hotel/HotelIndex'
// import VehicleIndex from './components/vehicle/VehicleIndex'
// import ReviewIndex from './components/review/ReviewIndex'
// import './App.css'
// import Layout from './components/dashboard/Layout'
// import HotelsGrid from './components/hotel/HotelsGrid'

// function App() {
//   return (
//     // <Routes>
//     //   <Route path="/" element={<AuthLayout/>}>
//     //     <Route element={<Layout/>}>
//     //       <Route index element={<Index/>}/>
//     //       {/*hotels*/}
//     //       <Route path="hotels" element={<HotelIndex/>}/>
//     //         <Route path="hotels/:id/:ids" element={<HotelsGrid/>}/>

//     //         {/*package*/}
//     //         <Route path="packages" element={<PackageIndex/>}/>
//     //         <Route path="packages/:id/:ids" element={<HotelsGrid/>}/>

//     //         {/*vehicle*/}
//     //         <Route path="vehicles" element={<VehicleIndex/>}/>
//     //         <Route path="vehicles/:id/:ids" element={<HotelsGrid/>}/>
//     //         <Route path="reviews" element={<ReviewIndex/>}/>
//     //         </Route>
//     //     </Route>
//     // </Routes>
//     <Routes>
//     <Route path="/" element={<AuthLayout/>}>
//       <Route element={<Layout/>}>
//         <Route index element={<Index/>}/>
//         <Route path="hotels" element={<HotelIndex/>}/>
//         <Route path="hotels/:id/:ids" element={<HotelsGrid/>}/>
//       </Route>
//     </Route>
//   </Routes>
//   )
// }

// function BasePage(){
//   const [count, setCount] = useState(0)

//   return(
//     <>
//           <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//        <h1 className="text-3xl font-bold underline text-blue-600">
//         Hello world!
//       </h1>
//       <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
//         Counter page
//       </button>
//       <h1 className=''>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
