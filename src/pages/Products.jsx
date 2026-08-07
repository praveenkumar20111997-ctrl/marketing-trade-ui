import { useEffect, useState } from "react";
import api from "../services/api";

function Products() {

    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        productName: "",
        brand: ""
    });

    const loadProducts = async () => {

        try {

            const response = await api.get("/products");

            setProducts(response.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load products");

        }
    };

    useEffect(() => {

        loadProducts();

    }, []);

    const handleChange = (event) => {

        setForm({
            ...form,
            [event.target.name]: event.target.value
        });

    };

    const addProduct = async (event) => {

        event.preventDefault();

        try {

            await api.post("/products", form);

            alert("Product created successfully");

            setForm({
                productName: "",
                brand: ""
            });

            loadProducts();

        } catch (error) {

            console.error(error);

            alert("Failed to create product");

        }
    };

    return (

        <div>

            <h1>Products</h1>

            <form onSubmit={addProduct}>

                <input
                    name="productName"
                    placeholder="Product Name"
                    value={form.productName}
                    onChange={handleChange}
                    required
                />

                <input
                    name="brand"
                    placeholder="Brand"
                    value={form.brand}
                    onChange={handleChange}
                />

                <button type="submit">
                    Add Product
                </button>

            </form>

            <hr />

            <table>

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Brand</th>
                    <th>Active</th>
                </tr>

                </thead>

                <tbody>

                {products.map(product => (

                    <tr key={product.id}>

                        <td>{product.id}</td>
                        <td>{product.productName}</td>
                        <td>{product.brand}</td>
                        <td>
                            {product.active ? "Yes" : "No"}
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>
    );
}

export default Products;