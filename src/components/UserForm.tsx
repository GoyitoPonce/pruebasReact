import { useState } from "react";
import axios from "axios";

export const UserForm = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        axios.post("http://localhost:3001/users", { name, email, age })
            .then(res => {
                console.log(res.data);
                setName(""); setEmail(""); setAge(0);
            })
            .catch(err => console.log(err));
    };

    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input type="number" placeholder="Age" value={age} onChange={e => setAge(Number(e.target.value))} />
            <button type="submit">Add User</button>
        </form>
    );
};
