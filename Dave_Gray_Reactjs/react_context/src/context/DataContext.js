// import  {createContext,useState,useEffect} from 'react';
// import { useHistory } from 'react-router-dom';

// import { useState,useEffect} from 'react';
// import { format } from 'date-fns';
// import api from './api/posts';
// import useWindowSize from './hooks/useWindowSize';
// import useAxiosFetch from './hooks/useAxiosFetch';


// export const DataProvider = ({ children }) =>{
//     const [posts,setPosts] = useState([]);
//     const [search,setSearch] = useState('');
//     const [searchResults,setSearchResults] = useState([]);
//     const [postTitle, setPostTitle] = useState('');
//     const [postBody,setPostBody] = useState('');
//     const [editTitle, setEditTitle] = useState('');
//     const [editBody,setEditBody] = useState('');
//     const history = useHistory();
//     const { width } = useWindowSize();

//     const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts');

//     useEffect(() => {
//         setPosts(data);
//     }, [data])




//     //here handleDelete,handleSubmit,handleEdit will be present




//     useEffect(() => {
//         const filteredResults = posts.filter((post) =>
//             ((post.body).toLowerCase()).includes(search.toLowerCase())
//             || ((post.title).toLowerCase()).includes(search.toLowerCase()));

//         setSearchResults(filteredResults.reverse());
//     }, [posts, search])

//     return(
//         <DataContext.Provider value={{
//             width,search,setSearch,
//             searchResults,fetchError,isLoading,
//             handleSubmit, postTitle, setPostTitle,postBody,setPostBody,
//             posts,handleEdit,editBody,setEditBody,editTitle,setEditBody,
//             handleDelete
//             }}>
//                     {children}
//         </DataContext.Provider>
//     )
// }

// export default DataContext;







// import  {createContext,useState,useEffect} from 'react';
// import { useHistory } from 'react-router-dom';

// import { useState,useEffect} from 'react';
// import { format } from 'date-fns';
// import api from './api/posts';
// import useWindowSize from './hooks/useWindowSize';
// import useAxiosFetch from './hooks/useAxiosFetch';


// export const DataProvider = ({ children }) =>{
//     const [posts,setPosts] = useState([]);
//     const [search,setSearch] = useState('');
//     const [searchResults,setSearchResults] = useState([]);
//     const [postTitle, setPostTitle] = useState('');
//     const [postBody,setPostBody] = useState('');
//     const [editTitle, setEditTitle] = useState('');
//     const [editBody,setEditBody] = useState('');
//     const history = useHistory();
//     const { width } = useWindowSize();

//     const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts');

//     useEffect(() => {
//         setPosts(data);
//     }, [data])

//     useEffect(() => {
//         const filteredResults = posts.filter((post) =>
//             ((post.body).toLowerCase()).includes(search.toLowerCase())
//             || ((post.title).toLowerCase()).includes(search.toLowerCase()));

//         setSearchResults(filteredResults.reverse());
//     }, [posts, search])

//     return(
//         <DataContext.Provider value={{
//             width,search,setSearch,
//             searchResults,fetchError,isLoading,
//             handleSubmit, postTitle, setPostTitle,postBody,setPostBody,
//             posts,handleEdit,editBody,setEditBody,editTitle,setEditBody,
//             handleDelete
//             }}>
//                     {children}
//         </DataContext.Provider>
//     )
// }

// export default DataContext;






// import  {createContext,useState,useEffect} from 'react';
// import { useHistory } from 'react-router-dom';

// import { useState,useEffect} from 'react';
// import { format } from 'date-fns';
// import api from './api/posts';
// // removed import useWindowSize from './hooks/useWindowSize';
// import useAxiosFetch from './hooks/useAxiosFetch';


// export const DataProvider = ({ children }) =>{
//     const [posts,setPosts] = useState([]);
//     const [search,setSearch] = useState('');
//     const [searchResults,setSearchResults] = useState([]);
//     //Newpost// const [postTitle, setPostTitle] = useState('');
//     //Newpost// const [postBody,setPostBody] = useState('');
//     const [editTitle, setEditTitle] = useState('');
//     const [editBody,setEditBody] = useState('');
//     const history = useHistory();
//     //const { width } = useWindowSize();

//     const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts');

//     useEffect(() => {
//         setPosts(data);
//     }, [data])

//     useEffect(() => {
//         const filteredResults = posts.filter((post) =>
//             ((post.body).toLowerCase()).includes(search.toLowerCase())
//             || ((post.title).toLowerCase()).includes(search.toLowerCase()));

//         setSearchResults(filteredResults.reverse());
//     }, [posts, search])

//     return(
//         <DataContext.Provider value={{
//             // width,
//             search,setSearch,
//             searchResults,fetchError,isLoading,
//             handleSubmit, postTitle, setPostTitle,postBody,setPostBody,
//             posts,handleEdit,editBody,setEditBody,editTitle,setEditBody,
//             handleDelete
//             }}>
//                     {children}
//         </DataContext.Provider>
//     )
// }

// export default DataContext;






// import  {createContext,useState,useEffect} from 'react';
// import { useHistory } from 'react-router-dom';

// import { useState,useEffect} from 'react';

// import api from './api/posts';
// // removed import useWindowSize from './hooks/useWindowSize';
// import useAxiosFetch from './hooks/useAxiosFetch';


// export const DataProvider = ({ children }) =>{
//     const [posts,setPosts] = useState([]);
//     const [search,setSearch] = useState('');
//     const [searchResults,setSearchResults] = useState([]);
//     //Newpost// const [postTitle, setPostTitle] = useState('');
//     //Newpost// const [postBody,setPostBody] = useState('');
//     const [editTitle, setEditTitle] = useState('');
//     const [editBody,setEditBody] = useState('');
//     const history = useHistory();
//     //const { width } = useWindowSize();

//     const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts');

//     useEffect(() => {
//         setPosts(data);
//     }, [data])

//     useEffect(() => {
//         const filteredResults = posts.filter((post) =>
//             ((post.body).toLowerCase()).includes(search.toLowerCase())
//             || ((post.title).toLowerCase()).includes(search.toLowerCase()));

//         setSearchResults(filteredResults.reverse());
//     }, [posts, search])

//     return(
//         <DataContext.Provider value={{
//             // width,
//             search,setSearch,
//             searchResults,fetchError,isLoading,
//             posts,setPosts, //handleEdit,editBody,setEditBody,editTitle,setEditBody,
//             handleDelete
//             }}>
//                     {children}
//         </DataContext.Provider>
//     )
// }

// export default DataContext;







// import  {createContext,useState,useEffect} from 'react';
// import { useHistory } from 'react-router-dom';

// import { useState,useEffect} from 'react';



// import useAxiosFetch from './hooks/useAxiosFetch';


// export const DataProvider = ({ children }) =>{
//     const [posts,setPosts] = useState([]);
//     const [search,setSearch] = useState('');
//     const [searchResults,setSearchResults] = useState([]);
//     // const [editTitle, setEditTitle] = useState('');
//     // const [editBody,setEditBody] = useState('');

//     const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts');

//     useEffect(() => {
//         setPosts(data);
//     }, [data])

//     useEffect(() => {
//         const filteredResults = posts.filter((post) =>
//             ((post.body).toLowerCase()).includes(search.toLowerCase())
//             || ((post.title).toLowerCase()).includes(search.toLowerCase()));

//         setSearchResults(filteredResults.reverse());
//     }, [posts, search])

//     return(
//         <DataContext.Provider value={{
//             search,setSearch,
//             searchResults,fetchError,isLoading,
//             posts,setPosts, 
            
//             }}>
//                     {children}
//         </DataContext.Provider>
//     )
// }

// export default DataContext;






// import { createContext,useState,useEffect} from 'react';
// import useAxiosFetch from '../hooks/useAxiosFetch';

// const DataContext = createContext({});

// export const DataProvider = ({ children }) =>{
//     const [posts,setPosts] = useState([]);
//     const [search,setSearch] = useState('');
//     const [searchResults,setSearchResults] = useState([]);
//     const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts');

//     useEffect(() => {
//         setPosts(data);
//     }, [data])

//     useEffect(() => {
//         const filteredResults = posts.filter((post) =>
//             ((post.body).toLowerCase()).includes(search.toLowerCase())
//             || ((post.title).toLowerCase()).includes(search.toLowerCase()));

//         setSearchResults(filteredResults.reverse());
//     }, [posts, search])

//     return(
//         <DataContext.Provider value={{
//             search,setSearch,
//             searchResults,fetchError,isLoading,
//             posts,setPosts, 
            
//             }}>
//                     {children}
//         </DataContext.Provider>
//     )
// }

// export default DataContext;












import { createContext, useState, useEffect } from 'react';
import useAxiosFetch from '../hooks/useAxiosFetch';

const DataContext = createContext({});

export const DataProvider = ({ children }) => {
    const [posts, setPosts] = useState([])
    const [search, setSearch] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    const { data, fetchError, isLoading } = useAxiosFetch('http://localhost:3500/posts');

    useEffect(() => {
        setPosts(data);
    }, [data])

    useEffect(() => {
        const filteredResults = posts.filter((post) =>
            ((post.body).toLowerCase()).includes(search.toLowerCase())
            || ((post.title).toLowerCase()).includes(search.toLowerCase()));

        setSearchResults(filteredResults.reverse());
    }, [posts, search])

    return (
        <DataContext.Provider value={{
            search, setSearch,
            searchResults, fetchError, isLoading,
            posts, setPosts
        }}>
            {children}
        </DataContext.Provider>
    )
}

export default DataContext;




