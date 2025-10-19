const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require("cors");


dotenv.config();

const app = express();

//middleware: parse JSON
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET","POST","PUT","DELETE"],
    credentials: true
    }));

//Connect DB
connectDB();

//Routes
app.use("/students",require("./routes/studentRoutes"));

//Default route(HOME page)
app.get("/",(req,res)=>{
    res.send("API server for Express JS is up and running");
});

//Start server
const PORT= process.env.PORT || 5000;

app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`));
