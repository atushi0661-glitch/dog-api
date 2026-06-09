const express = require("express");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");

app.get("/", async (req, res) => {
    try {
        const response = await axios.get("https://dog.ceo/api/breeds/image/random");

        res.render("index", {
            image: response.data.message
        });

    } catch (err) {
        res.send("API Error");
    }
});

app.listen(3000, () => {
    console.log("http://localhost:3000 で起動中");
});