import React from 'react';
import { useSelector } from 'react-redux';
import { saveAs } from 'file-saver';

const Exportcsv=()=>{
  const { data, columns } = useSelector((state) => state.table);

  const handleExport = () => {
    console.log(data);
    const visibleCols = columns.filter((c) => c.visible).map((col) => col.field);
    const header = visibleCols.join(",") + "\n";

    const rows = data.map((row) => visibleCols.map((field) => row[field]?? "").join(",")).join("\n")
    // console.log(rows);
    
    const csvFileContent = header + rows;
    // console.log(csvFileContent);
    const blob = new Blob([csvFileContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "table_data.csv");
  };

  return (
    <div>
      <button className="export" style={{witdh:"fit-content",height:"1.5rem"}} onClick={handleExport}>Export CSV</button>
    </div>
  );
}
export default Exportcsv
