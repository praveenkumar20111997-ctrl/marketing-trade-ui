import { useEffect, useState } from "react";
import api from "../services/api";

function Stock() {

    const [stock, setStock] = useState([]);

    const loadStock = async () => {

        try {

            const response = await api.get("/stock");

            setStock(response.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load stock");

        }
    };

    useEffect(() => {

        loadStock();

    }, []);

    return (

        <div>

            <h1>Current Stock</h1>

            <button onClick={loadStock}>
                Refresh
            </button>

            <table>

                <thead>

                <tr>
                    <th>Product Type ID</th>
                    <th>Product</th>
                    <th>Type</th>
                    <th>Specification</th>
                    <th>Unit</th>
                    <th>Available Stock</th>
                </tr>

                </thead>

                <tbody>

                {stock.map(item => (

                    <tr key={item.productTypeId}>

                        <td>{item.productTypeId}</td>

                        <td>{item.productName}</td>

                        <td>{item.typeName}</td>

                        <td>{item.specification}</td>

                        <td>{item.unit}</td>

                        <td>
                            <strong>
                                {item.quantity}
                            </strong>
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>
    );
}

export default Stock;