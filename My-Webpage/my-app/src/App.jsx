
import React, { useState, useEffect } from "react";
import axios from "axios";


function App() {

    const [stocks, setStocks] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        price: ""
    });


    // get api 
    const getStocks = async () => {

        const response = await axios.get(
            "http://localhost:4000/stocks"
        );
        console.log(response.data);

        setStocks(response.data);

    };


    // calling/getting
    useEffect(() => {
        getStocks();
    }, []);


    // Handle input
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    // post api
    const handleSubmit = async (e) => {

        e.preventDefault();

        await axios.post(
            "http://localhost:4000/stocks",
            {
                ...formData,
                price: Number(formData.price)
            }
        );

        alert("Stock Added Successfully!");

        setFormData({
            name: "",
            price: ""
        });

        getStocks();

    };


    return (

        <div style={{ padding: "30px" }}>

            <h1>Stock Management App</h1>


            {/* Add Stock Form */}

            <h2>Add New Stock</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Stock Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="price"
                    placeholder="Stock Price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Add Stock
                </button>

            </form>


            <hr />


            {/* Display All Stocks */}

            <h2>All Stocks</h2>

            <button onClick={getStocks}>
                Refresh Stocks
            </button>

            {stocks.map((stock) => (

                <div
                    key={stock._id}
                    style={{
                        border: "1px solid gray",
                        padding: "10px",
                        margin: "10px"
                    }}
                >

                    <h3>{stock.name}</h3>

                    <p>Price: ₹{stock.price}</p>

                </div>

            ))}

        </div>

    );

}

export default App;


