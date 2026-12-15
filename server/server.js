const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const connectDB = require('./Config/db');
const userRoute = require('./Routes/userRoute');

connectDB();

app.use("/api",userRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});