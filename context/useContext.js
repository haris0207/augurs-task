"use client"
import { createContext, useContext, useState } from "react";




export const DataContext=createContext()

export const DataProvider = ({ children }) => {
  const [expenseData, setExpenseData] = useState([]);

  return (
    <DataContext.Provider value={{ expenseData, setExpenseData }}>
      {children}
    </DataContext.Provider>
  );
};

const useData = () => {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error('useData must be used within a dataprovider');
  }

  return context;
};

export default useData;