import { useEffect, useState } from "react";
import api from "../services/api";

function Purchases() {

    const [purchases, setPurchases] = useState([]);
    const [types, setTypes] = useState([]);

    const [form, setForm] = useState({
        purchaseDate: "",
        invoiceNumber: "",
        notes: "",
        productTypeId: "",
        quantity: "",
        unitCost: ""
    });

    const loadData = async () => {

        try {

            const [purchaseResponse, typeResponse] =
                await Promise.all([
                    api.get("/purchases"),
                    api.get("/product-types")
                ]);

            setPurchases(purchaseResponse.data);
            setTypes(typeResponse.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load purchase data");

        }
    };

    useEffect(() => {

        loadData();

    }, []);

    const handleChange = (event) => {

        setForm({
            ...form,
            [event.target.name]: event.target.value
        });

    };

    const addPurchase = async (event) => {

        event.preventDefault();

        try {

            const request = {

                purchaseDate: form.purchaseDate,

                invoiceNumber:
                form.invoiceNumber,

                notes:
                form.notes,

                items: [

                    {
                        productTypeId:
                            Number(form.productTypeId),

                        quantity:
                            Number(form.quantity),

                        unitCost:
                            Number(form.unitCost)
                    }

                ]

            };

            await api.post("/purchases", request);

            alert(
                "Purchase created and stock updated"
            );

            setForm({
                purchaseDate: "",
                invoiceNumber: "",
                notes: "",
                productTypeId: "",
                quantity: "",
                unitCost: ""
            });

            loadData();

        } catch (error) {

            console.error(error);

            alert("Failed to create purchase");

        }
    };

    return (

        <div>

            <h1>Source Purchases</h1>

            <form onSubmit={addPurchase}>

                <input
                    type="date"
                    name="purchaseDate"
                    value={form.purchaseDate}
                    onChange={handleChange}
                    required
                />

                <input
                    name="invoiceNumber"
                    placeholder="Invoice Number"
                    value={form.invoiceNumber}
                    onChange={handleChange}
                />

                <select
                    name="productTypeId"
                    value={form.productTypeId}
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Product Type
                    </option>

                    {types.map(type => (

                        <option
                            key={type.id}
                            value={type.id}
                        >

                            {type.product?.productName}
                            {" - "}
                            {type.typeName}

                        </option>

                    ))}

                </select>

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    min="1"
                    step="1"
                    required
                />

                <input
                    type="number"
                    name="unitCost"
                    placeholder="Unit Cost"
                    value={form.unitCost}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                />

                <input
                    name="notes"
                    placeholder="Notes"
                    value={form.notes}
                    onChange={handleChange}
                />

                <button type="submit">
                    Create Purchase
                </button>

            </form>

            <hr />

            <h2>Purchase History</h2>

            <table>

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Date</th>
                    <th>Invoice</th>
                    <th>Items</th>
                </tr>

                </thead>

                <tbody>

                {purchases.map(purchase => (

                    <tr key={purchase.id}>

                        <td>{purchase.id}</td>

                        <td>
                            {purchase.purchaseDate}
                        </td>

                        <td>
                            {purchase.invoiceNumber}
                        </td>

                        <td>
                            {purchase.items?.length}
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>
    );
}

export default Purchases;