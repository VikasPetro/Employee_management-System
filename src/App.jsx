import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import EmployeeTable from './components/EmployeeTable'
import AddEmployee from './components/AddEmployee'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import UpdateEmployee from './components/UpdateEmployee'

function App() {
  return (
    <>
    <BrowserRouter>
      {/* Navbar */}
      <NavBar />
      <Routes>
        <Route index element={<EmployeeTable />} />
        <Route path="/" element={<EmployeeTable />} />
        <Route path="/addEmployee" element={<AddEmployee />} />
        <Route path="/updateEmployee/:id" element={<UpdateEmployee />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
