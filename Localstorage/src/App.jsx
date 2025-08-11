

import { useState } from 'react';
import './App.css'

function App() {


  const initialdata = {
    username: "",
    email: "",
    password: "",
    gender: "",
    city: ""

  };

  const [value, setvalue] = useState(initialdata);

  function handlechange(e) {
    setvalue({ ...value, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(value)
    let arr = JSON.parse(localStorage.getItem('Data')) || [];
    arr.push(value)

    let updateData = [...arr, value]

    localStorage.setItem("data", JSON.stringify(updateData))

  }



  return (
    <>
      <form onSubmit={handleSubmit}>

        <p>Username</p>
        <input type="text" name="username" placeholder='Enter Username' value={value.username} onChange={(e) => handlechange(e)} />

        <p>Password</p>
        <input type="Password" name="password" placeholder='Enter Password' value={value.password} onChange={ (e) => handlechange (e)} />

        <p>Email</p>
        <input type="Email" name="email" placeholder='Enter email' value={value.email} onChange={ (e) => handlechange (e)} />

        <p>Gender</p>
        <input type="radio" name='gender' value={'Male'} checked={value.gender === "Male"} onChange={(e) => handlechange (e)} /> Male
        <input type="radio" name='gender' value={'Female'} checked={value.gender === "Female"} onChange={(e) => handlechange  (e)} /> Female




        <br /><br />

        <select name="" id="" value={value.city} onChange={handlechange}>
          <option value="">Select City</option>
          <option value="Ahemdabad" name="Ahemdabad">Ahemdabad</option>
          <option value="Surat" name="Surat">Surat</option>
        </select>

        <br /><br />


        <input type="submit" value="sumbit" />
      </form>
    </>
  )
}

export default App
