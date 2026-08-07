import { useEffect, useState } from "react";
import api from "../services/api";

function Shops() {

    const [shops, setShops] = useState([]);

    const [form, setForm] = useState({
        shopName: "",
        ownerName: "",
        contactNumber: "",
        address: "",
        location: "",
        active: true
    });

    const loadShops = async () => {

        try {

            const response = await api.get("/shops");

            setShops(response.data);

        } catch (error) {

            console.error(error);
            alert("Unable to load shops");

        }
    };

    useEffect(() => {
        loadShops();
    }, []);

    const handleChange = (event) => {

        setForm({
            ...form,
            [event.target.name]: event.target.value
        });

    };

    const addShop = async (event) => {

        event.preventDefault();

        try {

            await api.post("/shops", form);

            alert("Shop created successfully");

            setForm({
                shopName: "",
                ownerName: "",
                contactNumber: "",
                address: "",
                location: "",
                active: true
            });

            loadShops();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to create shop"
            );

        }
    };

    return (
        <div>

            <div className="page-header">

                <div>
                    <h1>Shops</h1>
                    <p>Manage customer shops.</p>
                </div>

                <button onClick={loadShops}>
                    Refresh
                </button>

            </div>

            <form onSubmit={addShop}>

                <input
                    name="shopName"
                    placeholder="Shop Name"
                    value={form.shopName}
                    onChange={handleChange}
                    required
                />

                <input
                    name="ownerName"
                    placeholder="Owner Name"
                    value={form.ownerName}
                    onChange={handleChange}
                />

                <input
                    name="contactNumber"
                    placeholder="Contact Number"
                    value={form.contactNumber}
                    onChange={handleChange}
                />


                <input
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleChange}
                />

                <input
                    name="location"
                    placeholder="Location"
                    value={form.location}
                    onChange={handleChange}
                />

                <button type="submit">
                    Add Shop
                </button>

            </form>

            <div className="table-container">

                <h2>Shop List</h2>

                <table>

                    <thead>

                    <tr>
                        <th>ID</th>
                        <th>Shop</th>
                        <th>Owner</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>Active</th>
                    </tr>

                    </thead>

                    <tbody>

                    {shops.length === 0 ? (

                        <tr>
                            <td colSpan="8" className="empty">
                                No shops found
                            </td>
                        </tr>

                    ) : (

                        shops.map(shop => (

                            <tr key={shop.id}>

                                <td>{shop.id}</td>

                                <td>{shop.shopName}</td>

                                <td>
                                    {shop.ownerName || "-"}
                                </td>

                                <td>
                                    {shop.contactNumber || "-"}
                                </td>

                                <td>
                                    {shop.email || "-"}
                                </td>

                                <td>
                                    {shop.address || "-"}
                                </td>

                                <td>
                                    {shop.location || "-"}
                                </td>

                                <td>
                                    {shop.active ? "Yes" : "No"}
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

export default Shops;