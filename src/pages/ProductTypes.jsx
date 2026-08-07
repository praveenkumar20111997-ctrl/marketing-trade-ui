import { useEffect, useState } from "react";
import api from "../services/api";

function ProductTypes() {

    const [types, setTypes] = useState([]);
    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        productId: "",
        typeName: "",
        specification: "",
        unit: "REAM"
    });

    const loadData = async () => {

        try {

            const [typeResponse, productResponse] =
                await Promise.all([
                    api.get("/product-types"),
                    api.get("/products")
                ]);

            setTypes(typeResponse.data);
            setProducts(productResponse.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load data");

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

    const addType = async (event) => {

        event.preventDefault();

        try {

            await api.post("/product-types", {
                ...form,
                productId: Number(form.productId)
            });

            alert("Product type created");

            setForm({
                productId: "",
                typeName: "",
                specification: "",
                unit: "REAM"
            });

            loadData();

        } catch (error) {

            console.error(error);

            alert("Failed to create product type");

        }
    };

    return (

        <div>

            <h1>Product Types</h1>

            <form onSubmit={addType}>

                <select
                    name="productId"
                    value={form.productId}
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Product
                    </option>

                    {products.map(product => (

                        <option
                            key={product.id}
                            value={product.id}
                        >
                            {product.productName}
                        </option>

                    ))}

                </select>

                <input
                    name="typeName"
                    placeholder="Type Name"
                    value={form.typeName}
                    onChange={handleChange}
                    required
                />

                <input
                    name="specification"
                    placeholder="Specification"
                    value={form.specification}
                    onChange={handleChange}
                />

                <input
                    name="unit"
                    placeholder="Unit"
                    value={form.unit}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Add Product Type
                </button>

            </form>

            <hr />

            <table>

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Type</th>
                    <th>Specification</th>
                    <th>Unit</th>
                </tr>

                </thead>

                <tbody>

                {types.map(type => (

                    <tr key={type.id}>

                        <td>{type.id}</td>

                        <td>
                            {type.product?.productName}
                        </td>

                        <td>{type.typeName}</td>

                        <td>{type.specification}</td>

                        <td>{type.unit}</td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>
    );
}

export default ProductTypes;