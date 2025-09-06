import React from "react";
import DataTable, { TableColumn } from "react-data-table-component";

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

interface UserListProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export const UserList: React.FC<UserListProps> = ({ users, onEdit, onDelete }) => {
  const columns: TableColumn<User>[] = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
    },
    {
      name: "Age",
      selector: (row) => row.age.toString(),
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <>
          <button className="btn btn-sm btn-warning me-2" onClick={() => onEdit(row)}>Edit</button>
          <button className="btn btn-sm btn-danger" onClick={() => onDelete(row)}>Delete</button>
        </>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      minWidth: "180px", // <--- aquí defines un ancho mínimo
    },
  ];

  return (
    <div>
      <h2 className="mb-3">Users</h2>
    <DataTable
      columns={columns}
      data={users}
      pagination
      highlightOnHover
      striped
      responsive
      noDataComponent={<p>No users found.</p>}
    />
    </div>
  );
};
