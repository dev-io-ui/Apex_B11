import React from 'react'
import { useState } from 'react'
import axios from 'axios'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

   function handleChange(e) {
    // Extracts the typed text and updates React state
    setName(e.target.value);
  }
  function userRegister() {
    axios.post('http://localhost:5000/api/register', {
      name: name,
      email: email,
      password: password
    })
    .then((response) => {
      console.log(response.data);
      alert('User registered successfully!');
    })
    .catch((error) => {
      console.error(error);
      alert('Error registering user. Please try again.');
    });
  }



  return (
    <>
    <div>Register</div>
    
      <input type="text" name="name" placeholder="Name" value={name} onChange={handleChange}  />
      <input type="email" name="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit" onClick={userRegister}>Register</button>
    
    </>

  )
}
