"use client"
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Modal} from '@mui/material'
import React, { useState } from 'react'
import useData from '../context/useContext'
import ExpenseForm from './expenseForm';
import Link from 'next/link';
import EditExpense from './EditExpense';
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
function ExpenseTable() {
      const [open, setOpen] = React.useState(false);
      const[search,setSearch]=useState("")
      const[editExpenseObj,setEditExpenseObj]=useState()
  const handleOpen = (exp) => {
    setEditExpenseObj(exp)
    setOpen(true)
};
  const handleClose = () => setOpen(false);
 const {expenseData,setExpenseData}=useData()
  const handleEdit=()=>{
expenseData

  }
  const handleDelete=(id)=>{
    const data=[...expenseData]
    const filterdata= data.filter((el=>el.expenseName!==id))
    setExpenseData(filterdata)
  }

  function sortByExpense(){

     const data=[...expenseData]
    const filterdata= data.sort((a,b)=>b.expenseAmount-a.expenseAmount);
    setExpenseData(filterdata)
  }
const handleSearch=(e)=>{
   setSearch(e.target.value)
}

  return (<>
    <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-descriptio"
      >
        <Box sx={style}>
          <EditExpense expense={editExpenseObj}/>
        </Box>
      </Modal>
      <div>
        <input type='text' placeholder='Search' onChange={handleSearch} className='border-2 border-teal-700 py-2 px-4 mt-2'/>
      </div>
 
     <TableContainer >
      <Table sx={{ minWidth: 650 }} aria-label="simple tabl">
        <TableHead>
          <TableRow>
            <TableCell>Expense Name</TableCell>
            <TableCell align="right" onClick={sortByExpense} className="cursor-pointer">Expense Amount</TableCell>
            <TableCell align="right">Date</TableCell>
           <TableCell align="right">Edit</TableCell>
            <TableCell align="right">Delete</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
      {expenseData.filter((el=> el.expenseName.includes(search))).map(exp=>{
        return(
            <>
             <TableRow
              key={exp.expenseName
}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {exp.expenseName
}
              </TableCell>
              <TableCell align="right">{exp.expenseAmount}</TableCell>
              <TableCell align="right">{exp.date}</TableCell>
              <TableCell align="right" className="cursor-pointer" onClick={()=>handleOpen(exp)} >Edit</TableCell>
              <TableCell align="right" className="cursor-pointer" onClick={()=>handleDelete(exp.expenseName)} > Delete</TableCell>
            </TableRow>
            </>
        )
      })}
        </TableBody>
      </Table>
    </TableContainer>
     </>
  )
}

export default ExpenseTable