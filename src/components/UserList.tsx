import { useEffect, useState } from "react";
import axios from "axios";

interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

export const UserList = () => {
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        axios.get("http://localhost:3001/users")
            .then(res => setUsers(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div>
            <h2>Users</h2>
            <ul>
                {users.map(u => (
                    <li key={u.id}>{u.name} - {u.email} - {u.age}</li>
                ))}
            </ul>
        </div>
    );
};
