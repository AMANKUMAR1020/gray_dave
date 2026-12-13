// const Footer = () => {
//     const today = new Date();

//     return (
//         <footer>
//             <p>Copyright &copy; {today.getFullYear()}</p>
//         </footer>
//     )
// }

// export default Footer





const Footer = (length) => {
    const today = new Date();

    return (
        <footer>
            <div>{length} List {length === 1 ? "item" : "items"}</div>
            <p>Copyright &copy; {today.getFullYear()}</p>
        </footer>
    )
}

export default Footer
