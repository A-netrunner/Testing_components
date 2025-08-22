import type { Meta, StoryObj } from '@storybook/react';

import DataTable from '@/app/Components/Data_table';

// Mock data for stories
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active' as const, joinDate: '2023-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active' as const, joinDate: '2023-02-20' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor', status: 'inactive' as const, joinDate: '2023-03-10' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'active' as const, joinDate: '2023-04-05' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Admin', status: 'active' as const, joinDate: '2023-05-12' },
];

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A comprehensive data table with sorting, selection, and state management.',
      },
    },
  },
  argTypes: {
    data: {
      description: 'Array of user data to display',
    },
    loading: {
      description: 'Loading state of the table',
      control: { type: 'boolean' },
    },
    onSelectionChange: {
      description: 'Callback when selection changes',
      action: 'selection changed',
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DataTable>;

// Default story with data
export const Default: Story = {
  args: {
    data: mockUsers,
    loading: false,
  },
};

// Loading state story
export const Loading: Story = {
  args: {
    loading: true,
    data: mockUsers,
  },
};

// Empty state story
export const Empty: Story = {
  args: {
    data: [],
    loading: false,
  },
};

// Large dataset story
export const LargeDataset: Story = {
  args: {
    data: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ['Admin', 'User', 'Editor'][i % 3],
      status: i % 4 === 0 ? ('inactive' as const) : ('active' as const),
      joinDate: `2023-${String(Math.floor(i / 30) + 1).padStart(2, '0')}-${String((i % 30) + 1).padStart(2, '0')}`,
    })),
    loading: false,
  },
};
