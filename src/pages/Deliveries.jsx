import { useEffect, useState } from "react";
import api from "../services/api";

function Deliveries() {

    const [deliveries, setDeliveries] = useState([]);
    const [shops, setShops] = useState([]);
    const [productTypes, setProductTypes] = useState([]);

    const [form, setForm] = useState({
        shopId: "",
        deliveryDate: "",
        invoiceNumber: "",
        productTypeId: "",
        quantity: "",
        sellingPrice: "",
        purchaseCost: ""
    });

    const loadData = async () => {

        try {

            const [
                deliveryResponse,
                shopResponse,
                productTypeResponse
            ] = await Promise.all([

                api.get("/deliveries"),
                api.get("/shops"),
                api.get("/product-types")

            ]);

            setDeliveries(deliveryResponse.data);
            setShops(shopResponse.data);
            setProductTypes(productTypeResponse.data);

        } catch (error) {

            console.error(error);

            alert(
                "Unable to load delivery data. " +
                "Check backend and database."
            );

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

    const createDelivery = async (event) => {

        event.preventDefault();

        try {

            const request = {

                shopId: Number(form.shopId),

                deliveryDate: form.deliveryDate,

                invoiceNumber: form.invoiceNumber,

                items: [

                    {
                        productTypeId:
                            Number(form.productTypeId),

                        quantity:
                            Number(form.quantity),

                        sellingPrice:
                            Number(form.sellingPrice),

                        purchaseCost:
                            Number(form.purchaseCost)
                    }

                ]

            };

            console.log(
                "Delivery request:",
                request
            );

            await api.post(
                "/deliveries",
                request
            );

            alert(
                "Delivery created successfully"
            );

            setForm({
                shopId: "",
                deliveryDate: "",
                invoiceNumber: "",
                productTypeId: "",
                quantity: "",
                sellingPrice: "",
                purchaseCost: ""
            });

            loadData();

        } catch (error) {

            console.error(error);

            console.error(
                "Backend response:",
                error.response?.data
            );

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Failed to create delivery"
            );

        }
    };

    return (

        <div>

            <div className="page-header">

                <div>
                    <h1>Deliveries</h1>

                    <p>
                        Deliver products to shops
                        and calculate profit.
                    </p>
                </div>

                <button onClick={loadData}>
                    Refresh
                </button>

            </div>

            <form onSubmit={createDelivery}>

                <h2>Create Delivery</h2>

                <select
                    name="shopId"
                    value={form.shopId}
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Shop
                    </option>

                    {shops.map(shop => (

                        <option
                            key={shop.id}
                            value={shop.id}
                        >
                            {shop.shopName}
                        </option>

                    ))}

                </select>

                <input
                    type="date"
                    name="deliveryDate"
                    value={form.deliveryDate}
                    onChange={handleChange}
                    required
                />

                <input
                    name="invoiceNumber"
                    placeholder="Invoice Number"
                    value={form.invoiceNumber}
                    onChange={handleChange}
                />

                <br />

                <select
                    name="productTypeId"
                    value={form.productTypeId}
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Product Type
                    </option>

                    {productTypes.map(type => (

                        <option
                            key={type.id}
                            value={type.id}
                        >

                            {type.product?.productName}
                            {" - "}
                            {type.typeName}
                            {" - "}
                            {type.specification}

                        </option>

                    ))}

                </select>

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    min="0.01"
                    step="0.01"
                    value={form.quantity}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="purchaseCost"
                    placeholder="Purchase Cost"
                    min="0"
                    step="0.01"
                    value={form.purchaseCost}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="sellingPrice"
                    placeholder="Selling Price"
                    min="0"
                    step="0.01"
                    value={form.sellingPrice}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Create Delivery
                </button>

            </form>

            <div className="table-container">

                <h2>Delivery History</h2>

                <table>

                    <thead>

                    <tr>

                        <th>ID</th>
                        <th>Shop</th>
                        <th>Date</th>
                        <th>Total Sales</th>
                        <th>Total Cost</th>
                        <th>Profit</th>

                    </tr>

                    </thead>

                    <tbody>

                    {deliveries.length === 0 ? (

                        <tr>

                            <td
                                colSpan="6"
                                className="empty"
                            >
                                No deliveries found
                            </td>

                        </tr>

                    ) : (

                        deliveries.map(delivery => (

                            <tr key={delivery.id}>

                                <td>
                                    {delivery.id}
                                </td>

                                <td>
                                    {delivery.shop?.shopName ||
                                        delivery.shopName ||
                                        delivery.shop?.name ||
                                        delivery.shopId}
                                </td>

                                <td>
                                    {delivery.deliveryDate}
                                </td>

                                <td>
                                    ₹ {delivery.totalAmount}
                                </td>

                                <td>
                                    ₹ {delivery.totalCost}
                                </td>

                                <td className="profit">
                                    ₹ {delivery.totalProfit}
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

export default Deliveries;