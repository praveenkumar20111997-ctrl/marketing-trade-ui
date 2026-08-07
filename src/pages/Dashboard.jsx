import { Link } from "react-router-dom";

function Dashboard() {

    return (
        <div>

            <h1>Marketing Trade Dashboard</h1>

            <p className="dashboard-subtitle">
                Manage products, purchases, stock, suppliers,
                shops and deliveries.
            </p>

            <div className="dashboard-section">

                <h2>Module 1 - Inventory Management</h2>

                <div className="cards">

                    <Link to="/products" className="card">
                        <h3>📦 Products</h3>
                        <p>Manage products and brands.</p>
                    </Link>

                    <Link to="/product-types" className="card">
                        <h3>🗂 Product Types</h3>
                        <p>Manage product specifications and units.</p>
                    </Link>

                    <Link to="/purchases" className="card">
                        <h3>🛒 Source Purchases</h3>
                        <p>Record purchases and increase stock.</p>
                    </Link>

                    <Link to="/stock" className="card">
                        <h3>📊 Stock</h3>
                        <p>View available stock and inventory.</p>
                    </Link>

                </div>

            </div>

            <div className="dashboard-section">

                <h2>Module 2 - Sales Management</h2>

                <div className="cards">

                    <Link to="/suppliers" className="card">
                        <h3>🚚 Suppliers</h3>
                        <p>Manage wholesale suppliers.</p>
                    </Link>

                    <Link to="/shops" className="card">
                        <h3>🏪 Shops</h3>
                        <p>Manage customer shops.</p>
                    </Link>

                    <Link to="/deliveries" className="card">
                        <h3>📋 Deliveries</h3>
                        <p>Deliver products and calculate profit.</p>
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;