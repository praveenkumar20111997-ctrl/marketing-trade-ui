import { useEffect, useState } from "react";
import api from "../services/api";

function Suppliers() {

    const [suppliers, setSuppliers] = useState([]);

    const [form, setForm] = useState({
        name: "",
        contactPerson: "",
        phone: "",
        email: "",
        address: "",
        active: true
    });

    const loadSuppliers = async () => {

        try {

            const response = await api.get("/suppliers");

            setSuppliers(response.data);

        } catch (error) {

            console.error(error);
            alert("Unable to load suppliers");

        }
    };

    useEffect(() => {
        loadSuppliers();
    }, []);

    const handleChange = (event) => {

        setForm({
            ...form,
            [event.target.name]: event.target.value
        });

    };

    const addSupplier = async (event) => {

        event.preventDefault();

        try {

            await api.post("/suppliers", form);

            alert("Supplier created successfully");

            setForm({
                name: "",
                contactPerson: "",
                phone: "",
                email: "",
                address: "",
                active: true
            });

            loadSuppliers();

        } catch (error) {

            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to create supplier"
            );

        }
    };

    return (
        <div>

            <div className="page-header">
                <div>
                    <h1>Suppliers</h1>
                    <p>Manage wholesale suppliers.</p>
                </div>

                <button onClick={loadSuppliers}>
                    Refresh
                </button>
            </div>

            <form onSubmit={addSupplier}>

                <input
                    name="name"
                    placeholder="Supplier Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="contactPerson"
                    placeholder="Contact Person"
                    value={form.contactPerson}
                    onChange={handleChange}
                />

                <input
                    name="phone"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                />

                <input
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleChange}
                />

                <button type="submit">
                    Add Supplier
                </button>

            </form>

            <div className="table-container">

                <h2>Supplier List</h2>

                <table>

                    <thead>

                    <tr>
                        <th>ID</th>
                        <th>Supplier Name</th>
                        <th>Contact</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Active</th>
                    </tr>

                    </thead>

                    <tbody>

                    {suppliers.length === 0 ? (

                        <tr>
                            <td colSpan="7" className="empty">
                                No suppliers found
                            </td>
                        </tr>

                    ) : (

                        suppliers.map(supplier => (

                            <tr key={supplier.id}>

                                <td>{supplier.id}</td>

                                <td>{supplier.name}</td>

                                <td>
                                    {supplier.contactPerson || "-"}
                                </td>

                                <td>
                                    {supplier.phone || "-"}
                                </td>

                                <td>
                                    {supplier.email || "-"}
                                </td>

                                <td>
                                    {supplier.address || "-"}
                                </td>

                                <td>
                                    {supplier.active ? "Yes" : "No"}
                                </td>

                            </tr>

                        ))

                    )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Suppliers;