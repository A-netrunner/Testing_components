'use client'
import React, { useState } from 'react';
import Inputfields from '../Components/input_field';
import DataTable from '../Components/Data_table';

// Define your data structure
interface TestUser {
  id: number;
  name: string;
  email: string;
  age: number;
  status: 'active' | 'inactive';
  department: string;
}

const PageTesting = () => {
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState<TestUser[]>([]);
  const [sampleData, setSampleData] = useState<TestUser[]>([
    { id: 1, name: 'john Doe', email: 'john@example.com', age: 30, status: 'active', department: 'Engineering' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25, status: 'inactive', department: 'Design' },
    { id: 3, name: 'Bob', email: 'bob@example.com', age: 35, status: 'active', department: 'Marketing' },
    { id: 4, name: 'billota', email: 'billota@example.com', age: 28, status: 'active', department: 'Sales' },
    { id: 5, name: 'Dogesh', email: 'dogesh@example.com', age: 32, status: 'inactive', department: 'HR' },
  ]);

  // Column configuration (memoized to avoid re-creation each render)
  const columns = React.useMemo(() => [
    {
      key: 'id',
      title: 'ID',
      dataIndex: 'id' as keyof TestUser,
      sortable: true,
      render: (value: number) => <span className="font-mono text-blue-600">#{value}</span>,
    },
    {
      key: 'name',
      title: 'Full Name',
      dataIndex: 'name' as keyof TestUser,
      sortable: true,
      render: (value: string) => <span className="font-semibold">{value}</span>,
    },
    {
      key: 'email',
      title: 'Email Address',
      dataIndex: 'email' as keyof TestUser,
      sortable: true,
      render: (value: string) => (
        <a href={`mailto:${value}`} className="text-blue-600 hover:underline">
          {value}
        </a>
      ),
    },
    {
      key: 'age',
      title: 'Age',
      dataIndex: 'age' as keyof TestUser,
      sortable: true,
      render: (value: number) => <span className="font-mono">{value} yrs</span>,
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status' as keyof TestUser,
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === 'active'
              ? 'bg-green-100 text-green-800 border border-green-200'
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}
        >
          {value.toUpperCase()}
        </span>
      ),
    },
    {
      key: 'department',
      title: 'Department',
      dataIndex: 'department' as keyof TestUser,
      sortable: true,
      render: (value: string) => (
        <span className="px-2 py-1 bg-gray-100 rounded text-sm">
          {value}
        </span>
      ),
    },
  ], []);

  // Handle row selection
  const handleRowSelect = React.useCallback((rows: TestUser[]) => {
    setSelectedRows(rows);
    console.log('Selected users:', rows);
  }, []);

  // Simulate loading
  const simulateLoading = React.useCallback(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  }, []);

  // Add new user (uses state instead of mutating array)
  const addUser = () => {
    const newUser: TestUser = {
      id: sampleData.length + 1,
      name: `User ${sampleData.length + 1}`,
      email: `user${sampleData.length + 1}@example.com`,
      age: Math.floor(Math.random() * 40) + 20,
      status: Math.random() > 0.5 ? 'active' : 'inactive',
      department: ['Engineering', 'Design', 'Marketing', 'Sales', 'HR'][Math.floor(Math.random() * 5)],
    };
    setSampleData(prev => [...prev, newUser]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Testing Area</h1>
          <p className="text-gray-600">Testing the DataTable & Input_fields Components with variants</p>
        </div>

        {/* Input Fields Section */}
        <div id="input-fields" className="mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Input Fields Section</h2>
            <Inputfields />
          </div>
        </div>

        {/* Data Table Section */}
        <div id="data-table" className="mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-700">Data Table Section</h2>
              {/* Control Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={simulateLoading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2"
                >
                  <span>Simulate Loading</span>
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                >
                  Refresh Data
                </button>
                <button
                  onClick={addUser}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200"
                >
                  Add User
                </button>
              </div>
            </div>

            {/* Selection Info */}
            {selectedRows.length > 0 && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 font-medium">
                  Selected {selectedRows.length} user{selectedRows.length !== 1 ? 's' : ''}:
                  <span className="ml-2 text-blue-600">
                    {selectedRows.map(row => row.name).join(', ')}
                  </span>
                </p>
              </div>
            )}

            {/* Data Table */}
            <DataTable
              data={sampleData}
              columns={columns}
              loading={loading}
              selectable={true}
              onRowSelect={handleRowSelect}
              className="mb-6"
            />

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700">Total Users</h3>
                <p className="text-2xl font-bold text-gray-900">{sampleData.length}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-700">Active Users</h3>
                <p className="text-2xl font-bold text-green-900">
                  {sampleData.filter(user => user.status === 'active').length}
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-semibold text-red-700">Inactive Users</h3>
                <p className="text-2xl font-bold text-red-900">
                  {sampleData.filter(user => user.status === 'inactive').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Empty State Demo */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Empty State Demo</h2>
            <DataTable data={[]} columns={columns} />
          </div>
        </div>

        {/* Loading State Demo */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Loading State Demo</h2>
            <DataTable data={sampleData} columns={columns} loading={true} />
            <div><h1 className='text-gray-400'>I've never done test-cases so sorry :(</h1></div>
          </div>
          
        </div>

        {/* Selected Data Display */}
        {selectedRows.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6 border">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Selected Data (JSON)</h2>
            <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm">
              {JSON.stringify(selectedRows, null, 2)}
            </pre>
          </div>
        )}
      </div>
      
    </div>
  );
};

export default PageTesting;
