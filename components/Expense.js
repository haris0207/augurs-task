"use client"

import React, { useEffect, useState } from 'react'
import ExpenseForm from './expenseForm'
import ExpenseTable from './ExpenseTable'

function Expense() {
      
  return (
    <div>
        <ExpenseForm/>
        <ExpenseTable/>
    </div>
  )
}

export default Expense