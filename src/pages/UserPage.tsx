import { useState, useEffect } from "react";
import axios from "axios";
import { UserForm } from "../components/UserForm";
import { UserList } from "../components/UserList";
import { ConfirmModal } from "../components/ConfirmModal";
import { LoadingOverlay } from "../components/LoadingOverlay";

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

export const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [userToEdit, setUserToEdit] = useState<User | undefined>(undefined);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await axios.get<User[]>("http://localhost:3001/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = (user: User) => {
    setUserToDelete(user);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (!userToDelete) return;
    setLoadingDelete(true);
    try {
      await axios.delete(`http://localhost:3001/users/${userToDelete.id}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDelete(false);
      setShowConfirm(false);
      setUserToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setUserToDelete(null);
  };

  const handleEdit = (user: User) => {
    setUserToEdit(user);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEditComplete = () => {
    setUserToEdit(undefined);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container mt-4">
      <UserForm onUserAdded={fetchUsers} userToEdit={userToEdit} onEditComplete={handleEditComplete} />
      <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />

      <ConfirmModal
        show={showConfirm}
        message={`Are you sure you want to delete ${userToDelete?.name}?`}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <LoadingOverlay show={loadingDelete} text="Deleting user..." />
    </div>
  );
};
