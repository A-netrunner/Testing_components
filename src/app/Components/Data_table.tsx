'use client'
import React, { useState, useMemo, useCallback } from 'react';
import { ChevronUp, ChevronDown, Loader2,BookX } from 'lucide-react';

// TypeScript Interfaces
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  className?: string;
}

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  render?: (value: any, record: T, index: number) => React.ReactNode;
}

type SortOrder = 'asc' | 'desc' | null;

interface SortState {
  key: string;
  order: SortOrder;
}

// Main DataTable Component
const DataTable = <T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  className = '',
}: DataTableProps<T>) => {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [sortState, setSortState] = useState<SortState>({ key: '', order: null });

  // Sort data based on current sort state
  const sortedData = useMemo(() => {
    if (!sortState.key || !sortState.order) {
      return data;
    }

    return [...data].sort((a, b) => {
      const column = columns.find(col => col.key === sortState.key);
      if (!column) return 0;

      const aValue = a[column.dataIndex];
      const bValue = b[column.dataIndex];

      let comparison = 0;
      
      if (aValue === null || aValue === undefined) {
        comparison = bValue === null || bValue === undefined ? 0 : 1;
      } else if (bValue === null || bValue === undefined) {
        comparison = -1;
      } else if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      } else {
        comparison = String(aValue).localeCompare(String(bValue));
      }

      return sortState.order === 'asc' ? comparison : -comparison;
    });
  }, [data, sortState, columns]);

  // Handle column sorting
  const handleSort = useCallback((columnKey: string) => {
    setSortState(prev => {
      if (prev.key !== columnKey) {
        return { key: columnKey, order: 'asc' };
      }
      
      switch (prev.order) {
        case 'asc':
          return { key: columnKey, order: 'desc' };
        case 'desc':
          return { key: '', order: null };
        default:
          return { key: columnKey, order: 'asc' };
      }
    });
  }, []);

  // Handle row selection
  const handleRowSelect = useCallback((index: number) => {
    if (!selectable) return;

    setSelectedRows(prev => {
      const newSelection = new Set(prev);
      if (newSelection.has(index)) {
        newSelection.delete(index);
      } else {
        newSelection.add(index);
      }
      return newSelection;
    });
  }, [selectable]);

  // Handle select all
  const handleSelectAll = useCallback(() => {
    if (!selectable) return;

    setSelectedRows(prev => {
      const allSelected = prev.size === sortedData.length;
      const newSelection = allSelected ? new Set<number>() : new Set(sortedData.map((_, i) => i));
      return newSelection;
    });
  }, [selectable, sortedData]);

  // Effect to handle onRowSelect callback
  React.useEffect(() => {
    if (onRowSelect && selectedRows.size >= 0) {
      const selectedData = Array.from(selectedRows).map(i => sortedData[i]);
      onRowSelect(selectedData);
    }
  }, [selectedRows, sortedData, onRowSelect]);

  // Render sort icon
  const renderSortIcon = (columnKey: string) => {
    if (sortState.key !== columnKey) {
      return (
        <span className="ml-2 inline-flex flex-col">
          <ChevronUp className="h-3 w-3 text-gray-300" />
          <ChevronDown className="h-3 w-3 text-gray-300 -mt-1" />
        </span>
      );
    }

    return sortState.order === 'asc' ? (
      <ChevronUp className="ml-2 h-4 w-4 text-blue-600" />
    ) : (
      <ChevronDown className="ml-2 h-4 w-4 text-blue-600" />
    );
  };

  // Loading state
  if (loading) {
    return (
      <div className={`w-full ${className}`}>
        <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg border">
          <div className="flex flex-col items-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-2" />
            <p className="text-gray-600">Loading data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (!data || data.length === 0) {
    return (
      <div className={`w-full ${className}`}>
        <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg border">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-2xl text-gray-400"><BookX /></span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No data available</h3>
            <p className="text-gray-500">There are no records to display at this time.</p>
          </div>
        </div>
      </div>
    );
  }

  const isAllSelected = selectedRows.size === sortedData.length;
  const isIndeterminate = selectedRows.size > 0 && selectedRows.size < sortedData.length;

  return (
    <div className={`w-full ${className}`}>
      <div className="overflow-x-auto shadow-sm border border-gray-200 rounded-lg">
        <table className="min-w-full divide-y divide-gray-200" role="table">
          <thead className="bg-gray-50">
            <tr>
              {selectable && (
                <th 
                  scope="col" 
                  className="w-12 px-6 py-3 text-left"
                  aria-label="Select all rows"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    checked={isAllSelected}
                    ref={(input) => {
                      if (input) input.indeterminate = isIndeterminate;
                    }}
                    onChange={handleSelectAll}
                    aria-label="Select all rows"
                  />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                    column.sortable ? 'cursor-pointer hover:bg-gray-100 select-none' : ''
                  }`}
                  onClick={column.sortable ? () => handleSort(column.key) : undefined}
                  aria-sort={
                    sortState.key === column.key
                      ? sortState.order === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                  role={column.sortable ? 'columnheader button' : 'columnheader'}
                  tabIndex={column.sortable ? 0 : undefined}
                  onKeyDown={
                    column.sortable
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSort(column.key);
                          }
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center">
                    {column.title}
                    {column.sortable && renderSortIcon(column.key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedData.map((row, index) => (
              <tr
                key={index}
                className={`hover:bg-gray-50 transition-colors ${
                  selectedRows.has(index) ? 'bg-blue-50 border-blue-200' : ''
                }`}
                role="row"
              >
                {selectable && (
                  <td className="w-12 px-6 py-4">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      checked={selectedRows.has(index)}
                      onChange={() => handleRowSelect(index)}
                      aria-label={`Select row ${index + 1}`}
                    />
                  </td>
                )}
                {columns.map((column) => (
                  <td
                    key={`${index}-${column.key}`}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                    role="gridcell"
                  >
                    {column.render
                      ? column.render(row[column.dataIndex], row, index)
                      : String(row[column.dataIndex] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Selection summary */}
      {selectable && selectedRows.size > 0 && (
        <div className="mt-4 text-sm text-gray-600" role="status" aria-live="polite">
          {selectedRows.size} of {sortedData.length} row{sortedData.length !== 1 ? 's' : ''} selected
        </div>
      )}
    </div>
  );
};

// Usage Example Component
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  status: 'active' | 'inactive';
  joinDate: string;
}

const UsageExample: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState<User[]>([]);

  const sampleData: User[] = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', age: 28, status: 'active', joinDate: '2023-01-15' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', age: 32, status: 'inactive', joinDate: '2022-11-20' },
    { id: 3, name: 'Carol Davis', email: 'carol@example.com', age: 26, status: 'active', joinDate: '2023-03-10' },
    { id: 4, name: 'David Wilson', email: 'david@example.com', age: 45, status: 'active', joinDate: '2021-08-05' },
    { id: 5, name: 'Eva Brown', email: 'eva@example.com', age: 31, status: 'inactive', joinDate: '2022-12-01' },
  ];

  const columns = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name' as keyof User,
      sortable: true,
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email' as keyof User,
      sortable: true,
    },
    {
      key: 'age',
      title: 'Age',
      dataIndex: 'age' as keyof User,
      sortable: true,
      render: (value: number) => <span className="font-mono">{value}</span>,
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status' as keyof User,
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {value.toUpperCase()}
        </span>
      ),
    },
    {
      key: 'joinDate',
      title: 'Join Date',
      dataIndex: 'joinDate' as keyof User,
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
  ];

  const handleRowSelect = (rows: User[]) => {
    setSelectedRows(rows);
    console.log('Selected rows:', rows);
  };

  const simulateLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">DataTable Component Example</h1>
      
      <div className="mb-4 space-x-2">
        <button
          onClick={simulateLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Simulate Loading
        </button>
        <span className="text-gray-600">
          Selected: {selectedRows.length} row{selectedRows.length !== 1 ? 's' : ''}
        </span>
      </div>

      <DataTable
        data={sampleData}
        columns={columns}
        loading={loading}
        selectable={true}
        onRowSelect={handleRowSelect}
        className="mb-8"
      />

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-3">Selected Users:</h2>
        {selectedRows.length > 0 ? (
          <div className="bg-gray-50 p-4 rounded-lg">
            <pre className="text-sm overflow-auto">
              {JSON.stringify(selectedRows, null, 2)}
            </pre>
          </div>
        ) : (
          <p className="text-gray-500 italic">No users selected</p>
        )}
      </div>

      {/* Empty state example */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Empty State Example:</h2>
        <DataTable data={[]} columns={columns} />
      </div>
    </div>
  );
};

// Export both components
export default DataTable;
export { UsageExample };