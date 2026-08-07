import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import ProductTypes from "./pages/ProductTypes";
import Purchases from "./pages/Purchases";
import Stock from "./pages/Stock";

import Suppliers from "./pages/Suppliers";
import Shops from "./pages/Shops";
import SellingPrices from "./pages/SellingPrices";
import Deliveries from "./pages/Deliveries";

import "./App.css";

function App() {
    return (
        <BrowserRouter>

            <div className="app">

                <aside className="sidebar">

                    <h2>Marketing Trade</h2>

                    <div className="menu-section">
                        <div className="menu-title">Dashboard</div>

                        <Link to="/">
                            🏠 Dashboard
                        </Link>
                    </div>

                    <div className="menu-section">

                        <div className="menu-title">
                            Module 1 - Inventory
                        </div>

                        <Link to="/products">
                            📦 Products
                        </Link>

                        <Link to="/product-types">
                            🗂 Product Types
                        </Link>

                        <Link to="/purchases">
                            🛒 Source Purchases
                        </Link>

                        <Link to="/stock">
                            📊 Stock
                        </Link>

                    </div>

                    <div className="menu-section">

                        <div className="menu-title">
                            Module 2 - Sales
                        </div>

                        <Link to="/suppliers">
                            🚚 Suppliers
                        </Link>

                        <Link to="/shops">
                            🏪 Shops
                        </Link>

                        <Link to="/selling-prices">
                            💰 Selling Prices
                        </Link>

                        <Link to="/deliveries">
                            📋 Deliveries
                        </Link>

                    </div>

                </aside>

                <main className="content">

                    <Routes>

                        <Route
                            path="/"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/products"
                            element={<Products />}
                        />

                        <Route
                            path="/product-types"
                            element={<ProductTypes />}
                        />

                        <Route
                            path="/purchases"
                            element={<Purchases />}
                        />

                        <Route
                            path="/stock"
                            element={<Stock />}
                        />

                        <Route
                            path="/suppliers"
                            element={<Suppliers />}
                        />

                        <Route
                            path="/shops"
                            element={<Shops />}
                        />

                        <Route
                            path="/selling-prices"
                            element={<SellingPrices />}
                        />

                        <Route
                            path="/deliveries"
                            element={<Deliveries />}
                        />

                    </Routes>

                </main>

            </div>

        </BrowserRouter>
    );
}

export default App;