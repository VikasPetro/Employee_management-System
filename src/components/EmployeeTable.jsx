import  { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../Services/EmployeeService';
const EmployeeTable = () => {
  const[loading,setLoading]=useState(true);
  const [employeesData, setEmployeesData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await EmployeeService.getEmployees();
        setEmployeesData(response.data);
      } catch (error) {
        console.error("Error fetching employee data:", error);
      } setLoading(false);
    };
    fetchData();
  }, []);
  const deleteEmployee = (e,id) => {
    e.preventDefault();
        EmployeeService.deleteEmployeeById(id)
        .then(()=>{
          if(employeesData){
            setEmployeesData((prevElement) => prevElement.filter(employeeData => employeeData.id !== id));
          }
        }).catch((error)=>{
          console.log(error);
        });
  }
  const updateEmployee =(e,id)=>{
    e.preventDefault();
    navigate(`/updateEmployee/${id}`);
  }
  const navigate = useNavigate();

  return (
     <div className='flex flex-col items-center justify-center py-16'>
        <table className='shadow-lg bg-white/70 border border-gray-300 border-collapse w-2/3 text-center rounded-lg backdrop-blur-sm'>
          <thead className='bg-slate-600 text-white'>
            <tr>
              <th className='px-6 py-3 uppercase tracking-tight'>Name</th>
              <th className='px-6 py-3 uppercase tracking-tight'>Phone</th>
              <th className='px-6 py-3 uppercase tracking-tight'>Email</th>
              <th className='px-6 py-3 uppercase tracking-tight'>Actions</th>
            </tr>
          </thead>
          {!loading && (
          <tbody>
            { employeesData.map((employeeData) => (
            <tr  key={employeeData.id} className='border-b border-gray-300 text-gray-800 hover:bg-purple-200 hover:text-black transition-all duration-300'>
              <td className='px-6 py-4'>{employeeData.name}</td>
              <td className='px-6 py-4'>{employeeData.phone}</td>
              <td className='px-6 py-4'>{employeeData.email}</td>
              <td className='px-6 py-4 space-x-4'>
                <a  onClick={(e,id)=> updateEmployee(e,employeeData.id)} className='text-blue-600 hover:cursor-pointer'>Edit</a>
                <a onClick={(e,id)=> deleteEmployee(e,employeeData.id)} className='text-red-600 hover:cursor-pointer'>Delete</a>
              </td>
            </tr>
          ))}
          </tbody>
          )}
        </table>

        <button className='mt-6 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600' onClick={()=>
          navigate("/addEmployee")
        }>
          🧑‍💻 Add Employee
        </button>
      </div>
  )
}

export default EmployeeTable;