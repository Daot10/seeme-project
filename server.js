const express = require("express");
const connectBD = require("./config/db");
const dotenv = require("dotenv").config();
const cors = require("cors");
const port = 3000;

// Connect to files
connectBD();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// middleware de cors pour permetre la connection
app.use(
  cors({
    origin: "http://localhost:3001", // autorise cet url et port pour le front
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use("/api/post", require("./routes/post.route"));

//start server
app.listen(port, () => console.log("Server start on port " + port));
