import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import EmployeeGrid from './components/employee/EmployeeGrid';
import EmployeeDetailModal from './components/employee/EmployeeDetailModal';
import { LayoutGrid, List, Plus, Filter, Download, Search } from 'lucide-react';
import EmployeeCard from './components/employee/EmployeeCard';

function App() {
  const [employees, setEmployees] = useState([]);
  const [viewMode, setViewMode] = useState('tile'); // Default to tile view for visual impact
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All Departments');
  const [statusFilter, setStatusFilter] = useState('All Status');

  // Fetch employees from API
  React.useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();

        const mappedEmployees = data.map(user => {
          // Mocking some data that isn't in the API
          const departments = ['Engineering', 'Design', 'Product', 'Marketing'];
          const statuses = ['Active', 'Inactive', 'On Leave'];
          const randomDept = departments[Math.floor(Math.random() * departments.length)];
          const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

          return {
            id: user.id,
            name: user.name,
            role: user.company.bs,
            department: randomDept,
            status: randomStatus,
            email: user.email,
            phone: user.phone,
            location: user.address.city,
            joinDate: '2023-01-15',
            avatar: `https://i.pravatar.cc/150?u=${user.id}`,
            about: `Experienced professional working at ${user.company.name}. Passionate about ${user.company.catchPhrase}.`
          };
        });

        setEmployees(mappedEmployees);
      } catch (error) {
        console.error('Error fetching employees:', error);
      }
    };

    fetchEmployees();
  }, []);

  // Debounce search term
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch =
      emp.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(debouncedSearchTerm.toLowerCase());

    const matchesDepartment = departmentFilter === 'All Departments' || emp.department === departmentFilter;
    const matchesStatus = statusFilter === 'All Status' || emp.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  return (
    <Layout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Team Members</h1>
          <p className="text-gray-500 mt-2 text-lg">Manage your team members and their account permissions here.</p>
        </div>

        <div className="flex items-center space-x-3">
          <button className="flex items-center px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors shadow-sm font-medium">
            <Download size={18} className="mr-2" />
            Export
          </button>
          <button className="flex items-center px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 font-medium transform hover:-translate-y-0.5">
            <Plus size={18} className="mr-2" />
            Add Employee
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-8 flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="relative w-full sm:w-64">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-full transition-all"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Filter size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="pl-9 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-white w-full sm:w-40 cursor-pointer hover:border-gray-300 transition-colors"
              >
                <option>All Departments</option>
                <option>Engineering</option>
                <option>Design</option>
                <option>Product</option>
                <option>Marketing</option>
              </select>
            </div>
            <div className="relative flex-1 sm:flex-initial">
              <Filter size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-9 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-white w-full sm:w-40 cursor-pointer hover:border-gray-300 transition-colors"
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>On Leave</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex bg-gray-100 p-1.5 rounded-xl self-end lg:self-auto">
          <button
            className={`p-2 rounded-lg transition-all duration-200 ${viewMode === 'tile' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'}`}
            onClick={() => setViewMode('tile')}
            title="Tile View"
          >
            <LayoutGrid size={20} />
          </button>
          <button
            className={`p-2 rounded-lg transition-all duration-200 ${viewMode === 'grid' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'}`}
            onClick={() => setViewMode('grid')}
            title="Grid View"
          >
            <List size={20} />
          </button>
        </div>
      </div>

      {viewMode === 'tile' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-8">
          {filteredEmployees.map(employee => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onClick={setSelectedEmployee}
            />
          ))}
        </div>
      ) : (
        <EmployeeGrid
          employees={filteredEmployees}
          onRowClick={setSelectedEmployee}
        />
      )}

      {selectedEmployee && (
        <EmployeeDetailModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </Layout>
  );
}

export default App;
