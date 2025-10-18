import React, { useState } from 'react'
import { useDispatch,useSelector } from 'react-redux';
import { addRow } from '../features/tableSlice';
import "./addrow.css"


const AddRow=()=>{
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    role: "",
  });

  const [status,setStatus]=useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      addRow({
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        age: Number(formData.age),
        role: formData.role,
      })
    );
    setFormData({ name: "", email: "", age: "", role: "" });
    setStatus(false);
  };

  return (
    <>
    <button onClick={()=>setStatus(true)} style={{witdh:"fit-content",height:"1.5rem"}} >Add Entry</button>
    <div className='form' style={{display:status?"block":"none"}} >
    <form className="add-entry" onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      <input name="age" placeholder="Age" type="number" value={formData.age} onChange={handleChange} required />
      <input name="role" placeholder="Role" value={formData.role} onChange={handleChange} required />
      <button className='save-row-btn' type="submit">Add Row</button>
    </form>
    </div>
    </>
  );
}

export default AddRow

