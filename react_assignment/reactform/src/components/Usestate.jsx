import React, {useState} from 'react';

export default function Usestate() {
    return <UserProfile/>
}


function ToDoList(){

    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState('');

    const addTodo = () => {
        setTodos([...todos, newTodo]);
        setNewTodo('');
    };

    return (
        <div>
            <h2>Todo List</h2>
            <input type="text" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} />
            <button onClick={addTodo}>Add Todo</button>
            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo}</li>
                ))}
            </ul>
        </div>
    );
}

function UserProfile(){

    const [profile, setProfile] = useState({ 
            name: '',
            age: 0 
        });
    
    const changeProfile = (e) => {
        // e.preventDefault();
        const {name, value} = e.target;

        setProfile((prevProfile) => ({
            ...prevProfile, 
                [name]: value,
            }));
    }

    return(
        <div>
            <h2>User Profile</h2>
            <p>This is the user profile section.</p>
            <input 
                type="text"
                name="name" 
                placeholder="Name" 
                value={profile.name} 
                onChange={changeProfile} />

            <input 
                type="number" 
                name="age"
                placeholder="Age" 
                value={profile.age} 
                onChange={changeProfile} />

            <p>Name: {profile.name}</p>
            <p>Age: {profile.age}</p>
        </div>
    )
}