"use client"
import React, { useState } from 'react'
import useData from '../context/useContext'

function EditExpense({expense}) {
  
     const[expenseName,setExpenseName]=useState(expense.expenseName)
    const[expenseAmount,setExpenseAmount]=useState(expense.expenseAmount)
    const[date,setdate]=useState(expense.date)
    const{expenseData, setExpenseData}=useData()
   const handleSubmit=()=>{
     const data=[...expenseData]
     const filter= data.filter((el=>el.expenseName!==expense.expenseName))
    console.log(expenseName,expenseAmount,date)
    filter.push({...data,expenseName,expenseAmount,date})
    setExpenseData(filter)
    console.log(expenseData)
   }
  return (
    <>
    <div className='grid gap-4 sm:grid-cols-12'>
        <input type='text' placeholder='expense name' required className='border border-amber-200 sm:col-span-4 py-2'onChange={(e)=>setExpenseName(e.target.value)} value={expenseName}/>
         <input type='number' placeholder='expense amount' required className='border border-amber-400 sm:col-span-4 py-2' onChange={(e)=>setExpenseAmount(e.target.value)} value={expenseAmount}/>
         <input type='date' required onChange={(e)=>setdate(e.target.value)} value={date} className='border sm:col-span-4 py-2'/>
       

    </div>

      <button className='bg-teal-300 py-3 px-8 mt-1'onClick={handleSubmit}>Submit</button>
    </>
  )
  
}

export default EditExpense