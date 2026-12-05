import React, { useState } from 'react';
import axios from 'axios';
import UserForm from './components/UserForm';
import UserItem from './components/UserItem';
import './App.css';

const API_BASE = 'http://localhost:5000/api/users';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Get all the users
  const getUsers = async () => {
    try {
      const response = await axios.get(API_BASE);
      setUsers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="App">
      <h1>Create User</h1>
      <UserForm
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        getUsers={getUsers}
      />

      <button onClick={getUsers}>Display All Users</button>

      <div className="userlist">
        {users.map((user) => (
          <UserItem
            key={user._id}
            id={user._id}
            user={user}
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            setUsers={setUsers}
            getUsers={getUsers}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
