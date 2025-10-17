import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../Services/EmployeeService';

const UpdateEmployee = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [employeeData, setEmployeeData] = useState({
    id: id,
    name: '',
    phone: '',
    email: ''
  });

  const handleChange = (e) => {
    const value = e.target.value;
    setEmployeeData({
      ...employeeData,
      [e.target.name]: value
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await EmployeeService.getEmployeeById(id); 
        setEmployeeData(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [id]); 

  const handleUpdate = (e) => {
    e.preventDefault();
    EmployeeService.updateEmployee(employeeData, id)
      .then((response) => {
        console.log(response.data);
        navigate('/');
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className='flex flex-col items-center justify-center py-16'>
      <form className='bg-white/80 backdrop-blur-sm shadow-lg rounded-lg p-8 w-96 border border-gray-300'>
        <h2 className='text-2xl font-semibold text-center mb-6 text-slate-700'>
          Update Employee
        </h2>
        <div className='mb-4'>
          <label className='block text-black font-medium mb-2'>Name</label>
          <input
            value={employeeData.name}
            maxLength={40}
            type='text'
            name='name'
            onChange={handleChange}
            required
            className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black placeholder-gray-500'
            placeholder='Enter employee name'
          />
        </div>
        <div className='mb-4'>
          <label className='block text-black font-medium mb-2'>Phone</label>
          <input
            value={employeeData.phone}
            type='text'
            name='phone'
            required
            onChange={handleChange}
            onInput={(e) => (e.target.value = e.target.value.replace(/[^0-9]/g, ''))}
            maxLength={10}
            pattern='^[0-9]{10}$'
            className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black placeholder-gray-500'
            placeholder='Enter 10-digit phone number'
          />
        </div>
        <div className='mb-6'>
          <label className='block text-black font-medium mb-2'>Email</label>
          <input
            maxLength={30}
            type='email'
            name='email'
            value={employeeData.email}
            required
            onChange={handleChange}
            placeholder='Enter email address'
            className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black placeholder-gray-500'
          />
        </div>        
        <div className='flex justify-between'>
          <button
            onClick={handleUpdate}
            className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition'
          >
            Update
          </button>
          <button
            type='button'
            className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition'
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateEmployee;
