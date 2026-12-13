import { Outlet } from 'react-router-dom'
import HeaderLayout from './header/HeaderLayout'
import Footer from './Footer'

export default function Layout() {
    return (
    <div className="w-full h-screen bg-white dark:bg-gray-900">
        {/*NavBar*/}
        <HeaderLayout/>
        <Outlet/>
        <Footer/>
    </div>
    )
}









// import { Outlet } from 'react-router-dom'

// export default function Layout({children}: {children: React.ReactNode}) {
//     return (
//         <div>
//             Layout {/* Your navigation/sidebar here */}
//             <Outlet /> {/* Child routes render here */}
//         </div>
//     )
// }
