import logo from './logo.svg';
import './App.css';
import { useState } from "react";

function App() {

  function handleClick(event) {
    console.log(event.target.value);
  }

  const [inputValue, setInputValue] = useState('');
  const handleChange = (event) => {
    setInputValue(event.target.value);
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setInputValue('Hello React!');
    //console.log(inputValue);
  }

  const [mybio, setMyBio] = useState('');
  const handleChanges = (event) => {
    setMyBio('Software Developer')
  }

  const [role, setRole] = useState('');
  const handleCharges = (event) => {
    setRole('')
  }

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    age: '',
    city: '',
    bio: '',
    role: 'developer'
  });

  const handChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Enter Here: </label>
        <input type="text" value={inputValue} onChange={handleChange} />
        <br />
        <br />

        <label>Message:</label>
        <textarea value={mybio} onChange={(e) => setMyBio(e.target.value)}
          placeholder="Enter Your Message here..." />
        <br />
        <br />



        <input name="username" vaue={formData.username} onChange={handChange} placeholder="username" /><br /><br />
        <input name="email" vaue={formData.email} onChange={handChange} placeholder="email" /><br /><br />
        <input name="age" vaue={formData.age} onChange={handChange} placeholder="age" /><br /><br />
        <input name="city" vaue={formData.city} onChange={handChange} placeholder="city" /><br /><br />
        <input name="bio" vaue={formData.bio} onChange={handChange} placeholder="bio" /><br /><br />
        <input name="city" vaue={formData.city} onChange={handChange} placeholder="city" /><br /><br />

        <label>Role:</label>
        <select value={role} onChange={(e) => setRole(e.target.Value)}>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );


}

export default App;
