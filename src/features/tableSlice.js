import { createSlice } from "@reduxjs/toolkit";

const initialState={
    data:[
        {id:1,name:"ram",email:"ram123@gmail.com",age:30,role:"manager"},
        {id:2,name:"shayam",email:"shayam12@gmail.com",age:22,role:"developer"},
        {id:3,name:"aditya",email:"aditya@gmail.com",age:25,role:"designer"}
    ],
    columns:[
        {field:"name",visible:true},
        {field:"email",visible:true},
        {field:"age",visible:true},
        {field:"role",visible:true}
    ],
    search:""
}

const tableSlice=createSlice({
    name:"table",
    initialState,
    reducers:{
        addRow:(state,action)=>{
            state.data.push(action.payload);
        },
        deleteRow:(state,action)=>{
            state.data=state.data.filter((row)=>row.id!==action.payload);
        },
        toggleColumn:(state,action)=>{
            const column=state.columns.find((col)=>col.field==action.payload)
            if (column){
                column.visible=!column.visible;
            }
        },
        updateField:(state,action)=>{
               const {rowId,field,value}=action.payload;
               const row=state.data.find((row)=>row.id===rowId);
               if (row){
                 row[field]=value;
               }
        },
        setSearch:(state,action)=>{
            state.search=action.payload;
        }
    }
})

export const {addRow,deleteRow,toggleColumn,updateField,setSearch}=tableSlice.actions;
export default tableSlice.reducer;