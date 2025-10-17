import axios from "axios";
const EMPLOYEE_S_API_BASE_URL = "http://localhost:9090/employees";
class EmployeeService {
  saveEmployee(employeeData) {
    return axios.post(EMPLOYEE_S_API_BASE_URL, employeeData);
  }
  getEmployees() {
    return axios.get(EMPLOYEE_S_API_BASE_URL);
  }
  getEmployeeById(id) {
    return axios.get(EMPLOYEE_S_API_BASE_URL + '/' + id);
  }
  deleteEmployeeById(id){
    return axios.delete(EMPLOYEE_S_API_BASE_URL + '/' + id);
  }
  updateEmployee(employeeData,id) {
    return axios.put(EMPLOYEE_S_API_BASE_URL + '/' + id, employeeData);
  }
}
export default new EmployeeService();