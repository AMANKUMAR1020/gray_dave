// const Header = () => {

//     return (
//         <header>
//             <h1>Groceries List</h1>
//         </header>
//     )
// }

// export default Header;



const Header = ({title}) => {

    return (
        <header>
            <h1>{title}</h1>
        </header>
    )
}
Header.defaultProps ={
    title:"facebook"
}

export default Header;
