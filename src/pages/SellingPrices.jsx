import { useEffect, useState } from "react";
import api from "../services/api";

function SellingPrices() {

    const [prices, setPrices] = useState([]);
    const [productTypes, setProductTypes] = useState([]);
    const [shops, setShops] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        productTypeId: "",
        shopId: "",
        sellingPrice: "",
        active: true
    });

    const loadData = async () => {

        try {

            const [
                priceResponse,
                productResponse,
                shopResponse
            ] = await Promise.all([

                api.get("/selling-prices"),
                api.get("/product-types"),
                api.get("/shops")

            ]);

            setPrices(priceResponse.data);
            setProductTypes(productResponse.data);
            setShops(shopResponse.data);

        } catch (error) {

            console.error(error);

            // Fail silently on load - show empty lists
            setPrices([]);
            setProductTypes([]);
            setShops([]);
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

    const savePrice = async (event) => {

        event.preventDefault();

        try {

            const params = {
                shopId: Number(form.shopId),
                productTypeId: Number(form.productTypeId),
                sellingPrice: Number(form.sellingPrice),
            };

            if (editingId) {

                await api.put(
                    `/selling-prices/${editingId}`,
                    null,
                    { params: { ...params, active: form.active === true || form.active === "true" } }
                );

                alert(
                    "Selling price updated successfully"
                );

            } else {

                await api.post(
                    "/selling-prices",
                    null,
                    { params }
                );

                alert(
                    "Selling price created successfully"
                );
            }

            resetForm();

            await loadData();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to save selling price"
            );
        }
    };

    const editPrice = (price) => {

        setEditingId(price.id);

        setForm({

            productTypeId:
                String(price.productType?.id || price.productId),

            shopId:
                String(price.shop?.id || price.shopId),

            sellingPrice:
                String(price.sellingPrice),

            active:
            price.active
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const deactivatePrice = async (id) => {

        if (
            !window.confirm(
                "Deactivate this selling price?"
            )
        ) {
            return;
        }

        try {

            await api.delete(
                `/selling-prices/${id}`
            );

            alert(
                "Selling price deactivated"
            );

            await loadData();

        } catch (error) {

            console.error(error);

            alert(
                "Unable to deactivate selling price"
            );
        }
    };

    const resetForm = () => {

        setEditingId(null);

        setForm({
            productTypeId: "",
            shopId: "",
            sellingPrice: "",
            active: true
        });
    };

    return (

        <div>

            <div className="page-header">

                <div>

                    <h1>
                        Selling Prices
                    </h1>

                    <p>
                        Maintain shop-wise selling prices.
                    </p>

                </div>

                <button onClick={loadData}>
                    Refresh
                </button>

            </div>

            <form onSubmit={savePrice}>

                <h2>
                    {editingId
                        ? "Update Selling Price"
                        : "Add Selling Price"}
                </h2>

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
                            {type.typeName ? ` - ${type.typeName}` : ""}
                        </option>

                    ))}

                </select>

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

                    {editingId
                        ? "Update Price"
                        : "Save Price"}

                </button>

                {editingId && (

                    <button
                        type="button"
                        onClick={resetForm}
                    >
                        Cancel
                    </button>

                )}

            </form>

            <div className="table-container">

                <h2>
                    Selling Price List
                </h2>

                <table>

                    <thead>

                    <tr>

                        <th>ID</th>
                        <th>Product</th>
                        <th>Brand</th>
                        <th>Shop</th>
                        <th>Selling Price</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                    </thead>

                    <tbody>

                    {prices.length === 0 ? (

                        <tr>

                            <td
                                colSpan="7"
                                className="empty"
                            >
                                No selling prices found
                            </td>

                        </tr>

                    ) : (

                        prices.map(price => (

                            <tr key={price.id}>

                                <td>
                                    {price.id}
                                </td>

                                <td>
                                    {price.productType?.product?.productName || price.productName}
                                </td>

                                <td>
                                    {price.productType?.product?.brand || price.brand || "-"}
                                </td>

                                <td>
                                    {price.shop?.shopName || price.shopName}
                                </td>

                                <td>
                                    ₹{" "}
                                    {Number(
                                        price.sellingPrice
                                    ).toFixed(2)}
                                </td>

                                <td>

                                    {price.active
                                        ? "Active"
                                        : "Inactive"}

                                </td>

                                <td>

                                    <button
                                        onClick={() =>
                                            editPrice(price)
                                        }
                                    >
                                        Edit
                                    </button>

                                    {price.active && (

                                        <button
                                            onClick={() =>
                                                deactivatePrice(
                                                    price.id
                                                )
                                            }
                                        >
                                            Deactivate
                                        </button>

                                    )}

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

export default SellingPrices;