import React from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/users';

const UserItem = ({ id, user, name, setName, email, setEmail, setUsers, getUsers }) => {
  // Read: load this user's record into the input boxes
  const readUser = async () => {
    try {
      const response = await axios.get(API_BASE + '/' + id);
      setName(response.data.name);
      setEmail(response.data.email);
    } catch (error) {
      console.error(error);
    }
  };

  // Update: save the name and email from the input boxes to this user
  const updateUser = async () => {
    try {
      await axios.put(API_BASE + '/' + id, { name, email });
      setName('');
      setEmail('');
      getUsers();
    } catch (error) {
      console.error(error);
    }
  };

  // Delete: remove this user
  const deleteUser = async () => {
    try {
      const response = await axios.delete(API_BASE + '/' + id);
      setUsers((users) => users.filter((u) => u._id !== response.data._id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="user">
      <div className="text">
        {user.name} - {user.email}
      </div>
      <button onClick={readUser}>Read</button>
      <button onClick={updateUser}>Update</button>
      <button onClick={deleteUser}>Delete</button>
    </div>
  );
};

export default UserItem;
