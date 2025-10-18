import React, { useState } from 'react';
import Papa from 'papaparse';
import { useDispatch, useSelector } from 'react-redux';
import { addRow } from '../features/tableSlice';
import "./importcsv.css"

const Importcsv=()=>{
  const dispatch = useDispatch();
  const [status,setStatus]=useState(false);
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        console.log("Parsed Data:", results.data);
        const data = results.data;
        const requiredColumns = ["Name", "Email", "Age", "Role"];
        const fileColumns = Object.keys(data[0]);

        const isValid = requiredColumns.every((col) => fileColumns.includes(col));
        if (!isValid) {
          alert("Invalid CSV format. Expected columns: " + requiredColumns.join(", "));
          return;
        }
        data.forEach((row, index) => {
          dispatch(
            addRow({
              id: Date.now() + index,
              name: row.Name,
              email: row.Email,
              age: Number(row.Age),
              role: row.Role,
            })
          );
        });
      },
    });
  };

  return (
    <div className='importcsv'>
     <input id="importCsvInput" type="file" accept=".csv" onChange={handleFileUpload} style={{display:"none"}} />
     <label className='input-csv-file'
     htmlFor="importCsvInput">Import CSV</label>
     </div>
  );
}

export default Importcsv