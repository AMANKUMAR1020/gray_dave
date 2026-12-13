// import Header from './Header';
// import Content from './Content';
// import Footer from './Footer';

// function App() {

//   return (
//     <div className="App">
//       <Header />
//       <Content />
//       <Footer />
//     </div>
//   );
// }

// export default App;







// import Header from './Header';
// import Content from './Content';
// import Footer from './Footer';
// import AddItem from './AddItem';
// //9
// import { useState } from 'react';

// function App() {
//     const [items, setItems] = useState([
//         {
//             id: 1,
//             checked: true,
//             item: "One half pound bag of Cocoa Covered Almonds Unsalted"
//         },
//         {
//             id: 2,
//             checked: false,
//             item: "Item 2"
//         },
//         {
//             id: 3,
//             checked: false,
//             item: "Item 3"
//         }
//     ]);

//     const [newItem,setNewItem] = useState(``)

//     const AddItem =(item)=>{
//       const id = items.length ? items[items.length - 1].id + 1 : 1;
//       const myNewItem = {id,
//                       checked:false,
//                       item };
//       const listItems = [...items,myNewItem];
//         setItems(listItems);
//         localStorage.setItem('shoppinglist', JSON.stringify(listItems));
//     }
//     const handleCheck = (id) => {
//         const listItems = items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item);
//         setItems(listItems);
//         localStorage.setItem('shoppinglist', JSON.stringify(listItems));
//         console.log("listItems"+listItems);
//     }

//     const handleDelete = (id) => {
//         const listItems = items.filter((item) => item.id !== id);
//         setItems(listItems);
//         localStorage.setItem('shoppinglist', JSON.stringify(listItems));
//          console.log("handleDelete"+handleDelete);
//     }

//     const handleSubmit = (e)=>{
//       e.preventDefault();
//       if(!newItem) return;
//       //addItem
//       console.log(`${newItem} Submitted`);
//       setNewItem('');
//     }
//   return (
//     <div className="App">
//       <Header title="walmart"/>
//       <AddItem
//       newItem={newItem}
//       setNewItem={setNewItem}
//       handleSubmit={handleSubmit}
//       />
      
//       <Content 
//       items={items}
//       handleCheck={handleCheck}
//       handleDelete={handleDelete}/>
      
//       <Footer length={items.length}/>
//     </div>
//   );
// }

//  export default App






import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import AddItem from './AddItem';

import { useState } from 'react';

function App() {
    const [items, setItems] = useState([
        {
            id: 1,
            checked: true,
            item: "One half pound bag of Cocoa Covered Almonds Unsalted"
        },
        {
            id: 2,
            checked: false,
            item: "Item 2"
        },
        {
            id: 3,
            checked: false,
            item: "Item 3"
        }
    ]);

    const [newItem,setNewItem] = useState(``)

    const setAndSaveItems =(newItems)=>{
        setItems(newItems);
        localStorage.setItem('shoppinglist', JSON.stringify(newItems));
    }

    const addItem =(item)=>{
      const id = items.length ? items[items.length - 1].id + 1 : 1;
      const myNewItem = {id,
                      checked:false,
                      item };

      const listItems = [...items,myNewItem];
      setAndSaveItems(listItems);
    }
    const handleCheck = (id) => {
        const listItems = items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item);
        setAndSaveItems(listItems);
        console.log("listItems"+listItems);
    }

    const handleDelete = (id) => {
        const listItems = items.filter((item) => item.id !== id);
        setAndSaveItems(listItems);
        console.log("handleDelete"+handleDelete);
    }

    const handleSubmit = (e)=>{
      e.preventDefault();
      if(!newItem) return;
      addItem(newItem);
      console.log(`${newItem} Submitted`);
      setNewItem('');
    }
  return (
    <div className="App">
      <Header title="walmart"/>
      <AddItem
      newItem={newItem}
      setNewItem={setNewItem}
      handleSubmit={handleSubmit}
      />
      
      <Content 
      items={items}
      handleCheck={handleCheck}
      handleDelete={handleDelete}/>
      
      <Footer length={items.length}/>
    </div>
  );
}

export default App;







// import Header from './Header';
// import Content from './Content';
// import Footer from './Footer';
// import AddItem from './AddItem';

// import { useState } from 'react';

// function App() {
// //  const [items, setItems] = useState(JSON.parse(localStorage.getItem(`shppingList`)));
// const [items, setItems] = useState(
//  JSON.parse(localStorage.getItem(`shoppingList`))
// );

//     const [newItem,setNewItem] = useState(``)

//     const setAndSaveItems =(newItems)=>{
//         setItems(newItems);
//         localStorage.setItem('shoppinglist', JSON.stringify(newItems));
//     }

//     const addItem =(item)=>{
//       const id = items.length ? items[items.length - 1].id + 1 : 1;
//       const myNewItem = {id,
//                       checked:false,
//                       item };
                      
//       const listItems = [...items,myNewItem];
//       setAndSaveItems(listItems);
//     }
//     const handleCheck = (id) => {
//         const listItems = items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item);
//         setAndSaveItems(listItems);
//         console.log("listItems"+listItems);
//     }

//     const handleDelete = (id) => {
//         const listItems = items.filter((item) => item.id !== id);
//         setAndSaveItems(listItems);
//         console.log("handleDelete"+handleDelete);
//     }

//     const handleSubmit = (e)=>{
//       e.preventDefault();
//       if(!newItem) return;
//       addItem(newItem);
//       console.log(`${newItem} Submitted`);
//       setNewItem('');
//     }
//   return (
//     <div className="App">
//       <Header title="walmart"/>
//       <AddItem
//       newItem={newItem}
//       setNewItem={setNewItem}
//       handleSubmit={handleSubmit}
//       />
      
//       <Content 
//       items={items}
//       handleCheck={handleCheck}
//       handleDelete={handleDelete}/>
      
//       <Footer length={items.length}/>
//     </div>
//   );
// }

// export default App;
