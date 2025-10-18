import React, { useState } from 'react'
import { useDispatch,useSelector } from "react-redux";
import { updateField,deleteRow,setSearch } from '../features/tableSlice';
import ManageColumn from './ManageColumn';
import Importcsv from './Importcsv';
import Exportcsv from './Exportcsv';
import "./table.css"
import AddRow from './AddRow';
import downkey from "../assets/downkey.png";
import upkey from "../assets/up-arrow.png";
import leftArrow from "../assets/left-arrow.png";
import rightArrow from "../assets/right-arrow.png";


const Table = () => {
   const dispatch=useDispatch();
   const {data,columns,search}=useSelector((state)=>state.table);
   const [sortRow,setSortRow]=useState({field:null,direction:"asc"})
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
   const filteredData = data.filter((row) =>
    Object.values(row).some((val) =>
      val?.toString().toLowerCase().includes(search.toLowerCase())
    )
  );
   const [editingField,setEditingField]=useState({
    rowId:null,
    field:null,
  })
  const [editValue,setEditValue]=useState("");

  const handleSort = (field) => {
    let direction = "asc";
    if (sortRow.field === field && sortRow.direction === "asc") {
      direction = "desc";
    }
    setSortRow({ field, direction });
  };

  const sortedData = [...filteredData].sort((a, b) => {
    const field = sortRow.field;
    if (!field) return 0;

    const valA = a[field] ? a[field].toString().toLowerCase() : "";
    const valB = b[field] ? b[field].toString().toLowerCase() : "";

    if (valA < valB) return sortRow.direction === "asc" ? -1 : 1;
    if (valA > valB) return sortRow.direction === "asc" ? 1 : -1;
    return 0;
  });
   
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = sortedData.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(sortedData.length / rowsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

   const handleDoubleClick=(rowId,field,value)=>{
       setEditingField({rowId,field})
       setEditValue(value)
       dispatch(updateField(rowId,field,value))
   }

   const handleSave=()=>{
      if(editValue.trim()==="") return;
      dispatch(updateField({rowId:editingField.rowId,field:editingField.field,value:editValue}));
      setEditingField({rowId:null,field:null});
   }

   const handleCancel=()=>{
       setEditingField({rowId:null,field:null});
       setEditValue("");
   }
  return (
<div className='main-body'>
      <h2 className='app-name'>Dynamic Data Table Manager</h2>
      <div className='main-content'>
      <div className='table-operation'>
      <div className='search-input'>
      <input
        className='search-bar'
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
      </div>
      <div className='some-action'>
      <Importcsv/>
      <Exportcsv/>
      <AddRow/>
      <ManageColumn/>
      </div>
      </div>
      
      <div className='main'>
      <div className='table'>
      <table className='tableData'>
        <thead>
          <tr>
          {
            columns.filter((c)=>c.visible).map((col)=>(
              <th className="table-heading" key={col.field} onClick={()=>handleSort(col.field)}>
                {col.field.toUpperCase()}{""}
                 {sortRow.field === col.field ? (
                    sortRow.direction === "asc" ?<img className="sort-key" src={upkey}/>:<img className="sort-key" src={downkey}/>
                  ) : (
                    ""
                  )}
                </th>
                ))
          }
             <th className='table-heading'>Action</th>
          </tr>
        </thead>

        <tbody>
    
      {currentRows.length > 0 ?( currentRows.map((row) => (
        <tr key={row.id}>
      {
        columns.filter((c)=>c.visible).map((col)=>(
    <td className="field" key={col.field} onDoubleClick={()=>handleDoubleClick(row.id,col.field,row[col.field])} >         
      { editingField.rowId===row.id && editingField.field===col.field?
        ( <input className="edit-input-field" type={col.field==="age"?"number":"text"} onChange={(e)=>setEditValue(e.target.value)} onKeyDown={(e)=>e.key==="Enter" && handleSave()} value={editValue}/>
        
      ):(
        row[col.field]
        )}
        </td>
      ))}
    <td className='delete-save-btn'>{editingField.rowId===row.id?
    (
      <>
      <button className="save-btn" onClick={handleSave}>Save</button>
      <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
      </>
    ):(
      <>
      <button className="delete-row-btn" onClick={() => dispatch(deleteRow(row.id))}>Delete</button>
      </>
      
    )}
    </td>
    
    </tr>
     ))
    ) : (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: "center" }}>
                No Data Found
              </td>
            </tr>
          )}
  </tbody>
      </table>
      </div>

       <div className="prev-next-btn">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <img style={{width:"1rem",height:"1rem",marginTop:"5px"}} src={leftArrow}/>Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => handlePageChange(i + 1)}
            style={{
              margin: "0 5px",
              backgroundColor: currentPage === i + 1 ? "#1976d2" : "#eee",
              color: currentPage === i + 1 ? "#fff" : "#000",
            }}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next <img style={{width:"1rem",height:"1rem",marginTop:"5px"}} src={rightArrow}/>
        </button>
      </div>
      </div>
      </div>

</div>
  )
}

export default Table
