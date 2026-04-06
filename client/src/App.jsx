import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PlusCircle, Loader2 } from 'lucide-react';
import EmployeeTable from './components/EmployeeTable';
import EmployeeModal from './components/EmployeeModal';

const API_URL = 'http://localhost:8834/data'; // Backend route for data

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      // Sort new employees to the top, then alphabetically
      const sorted = (response.data.donnée || []).sort((a, b) => {
        if (a.isNewEmployee === b.isNewEmployee) {
          return (a.NomPrénom || '').localeCompare(b.NomPrénom || '');
        }
        return a.isNewEmployee ? -1 : 1;
      });
      setEmployees(sorted);
      setError('');
    } catch (err) {
      setError('Failed to fetch employees. Please ensure the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setEditingEmployee(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchEmployees();
      } catch (err) {
        alert("Failed to delete employee.");
      }
    }
  };

  const handleModalSubmit = async (formData) => {
    try {
      if (editingEmployee) {
        await axios.put(`${API_URL}/${editingEmployee._id}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setIsModalOpen(false);
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save employee.");
      console.error(err);
    }
  };

  if (loading && employees.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center no-print border-b border-gray-200 pb-5">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              ONEE Workflow Manager
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage employee allocations and hardware equipment seamlessly.
            </p>
          </div>
          <button onClick={handleAddClick} className="btn-primary mt-4 sm:mt-0 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
            <PlusCircle size={20} />
            Add New Employee
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm no-print">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-red-700 font-medium">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        <EmployeeTable
          employees={employees}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />

        <EmployeeModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleModalSubmit}
          editingEmployee={editingEmployee}
        />

      </div>
    </div>
  );
}

export default App;
