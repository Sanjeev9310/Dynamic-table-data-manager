import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleColumn } from '../features/tableSlice';
import arrowBtn from "../assets/down.png"
import "./manageColumn.css"

const ManageColumn=()=>{
  const dispatch = useDispatch();
  const { columns } = useSelector((state) => state.table);
  const [status,setStatus]=useState(false);

  return (
    <div>
      <button style={{width:"fit-content",height:"fit-content"}} onClick={()=>status?setStatus(false):setStatus(true)}>Manage Columns <img className="arrow-image" style={{width:"1rem",height:"1rem",marginTop:"0.1rem"}} src={arrowBtn}/></button>
      <div className="field-that-show-ui" style={{display:status?'block':"none"}}>
      {columns.map((col) => (
        <label key={col.field} >
          <input
            type="checkbox"
            checked={col.visible}
            onChange={() => dispatch(toggleColumn(col.field))}
          />
          {col.field}
        </label>
      ))}
      </div>
    </div>
  );
}
export default ManageColumn
