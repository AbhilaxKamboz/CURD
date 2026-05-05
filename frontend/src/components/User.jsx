import { useEffect, useState } from "react";
import axios from "axios";

export default function User() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        age: ""
    });
    const [edit, setEdit] = useState(null);

    // Fetch users
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = () => {
        axios.get("http://localhost:5000/user")
            .then(res => setUsers(res.data));
    };

    // Add Users
    const handleSubmit = () => {
        if (edit) {
            if (!form.name || !form.email || !form.age) {
                console.log("Please Enter all the Fields");
                alert("Please Enter all the Fields");
                return;
            } else {
                axios.put(`http://localhost:5000/user/${edit}`, form)
                    .then(() => {
                        fetchUsers();
                        setEdit(null);
                        setForm({ name: "", email: "", age: "" });
                    });
            }
        }
        else {
            if (!form.name || !form.email || !form.age) {
                console.log("Please Enter all the Fieds");
                alert("Please Enter all the Fields");
                return;
            } else {

                axios.post("http://localhost:5000/user", form)
                    .then(() => {
                        fetchUsers();
                        setForm({ name: "", email: "", age: "" });
                    });
            }
        }
    };

    //Edit User
    const hadnleEdit = (user) => {
        setForm({
            name: user.name,
            email: user.email,
            age: user.age
        });
        setEdit(user._id);
    };

    // Delete Users
    const deleteUsers = (id) => {
        const Delete = confirm("Do You want to delete this user");
        if (Delete) {
            axios.delete(`http://localhost:5000/user/${id}`)
                .then(() => fetchUsers());
        }
    };

    const handleClear = () => {
        setForm({
            name: "", email: "", age: ""
        });
        setEdit(null);
    }

    return (
        <div>
            <h2>User Management</h2>

            <input placeholder="Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} />
            <br />

            <input placeholder="Email"
            type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} />
            <br />
            <input placeholder="Age"
                value={form.age}
                onChange={e => setForm({ ...form, age: e.target.value })} />
            <span> </span>
            <br />
            <button onClick={handleSubmit}>{edit ? "Edit User" : "Add User"}</button>
            <span> </span>
            <button onClick={handleClear}>Clear Form</button>

            <h3>User List</h3>
            <ol>
                {users.map(user => (
                    <li key={user._id}>
                        {user.name} - {user.email} - {user.age}
                        <span> </span>
                        <button onClick={() => hadnleEdit(user)}> Edit </button>
                        <span> </span>
                        <button onClick={() => deleteUsers(user._id)}> Delete </button>
                    </li>
                ))}
            </ol>
        </div>
    );
}