import { useState, useEffect } from "react";
import axios from "axios";
import { LoadingOverlay } from "./LoadingOverlay";
import { isAlphanumeric, isEmail, isPositiveNumber } from "../utils/validators";

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

interface UserFormProps {
  onUserAdded: () => void;
  userToEdit?: User;
  onEditComplete?: () => void;
}

export const UserForm: React.FC<UserFormProps> = ({ onUserAdded, userToEdit, onEditComplete }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [errors, setErrors] = useState({ name: false, email: false, age: false });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userToEdit) {
      setName(userToEdit.name);
      setEmail(userToEdit.email);
      setAge(userToEdit.age);
      setErrors({ name: false, email: false, age: false });
    } else {
      setName("");
      setEmail("");
      setAge("");
      setErrors({ name: false, email: false, age: false });
    }
  }, [userToEdit]);

  useEffect(() => {
    setErrors({
      name: name !== "" && !isAlphanumeric(name),
      email: email !== "" && !isEmail(email),
      age: age !== "" && !isPositiveNumber(age),
    });
  }, [name, email, age]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const hasError = !isAlphanumeric(name) || !isEmail(email) || !isPositiveNumber(age);
    if (hasError) return;

    setLoading(true);
    try {
      if (userToEdit) {
        await axios.put(`http://localhost:3001/users/${userToEdit.id}`, { name, email, age });
        onEditComplete?.();
      } else {
        await axios.post("http://localhost:3001/users", { name, email, age });
        onUserAdded();
      }
      setName("");
      setEmail("");
      setAge("");
      setErrors({ name: false, email: false, age: false });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (error: boolean) => `form-control mb-2 ${error ? "is-invalid" : ""}`;

  return (
    <>
      <LoadingOverlay show={loading} text={userToEdit ? "Updating user..." : "Saving user..."} />
      <form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm bg-light mb-4">
        <input className={inputClass(errors.name)} placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        {errors.name && <div className="text-danger mb-2">Name must be alphanumeric</div>}

        <input className={inputClass(errors.email)} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        {errors.email && <div className="text-danger mb-2">Invalid email format</div>}

        <input type="number" className={inputClass(errors.age)} placeholder="Age" value={age} onChange={e => setAge(Number(e.target.value))} />
        {errors.age && <div className="text-danger mb-2">Age must be a positive number</div>}

        <button type="submit" className="btn btn-primary w-100">{userToEdit ? "Update User" : "Add User"}</button>
      </form>
    </>
  );
};
