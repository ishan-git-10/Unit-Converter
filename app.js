const express = require("express");
const lodash = require("lodash");

const app = express();

const categories = [
    {
        slug: "length",
        name: "Length",
        icon: "fa-ruler-horizontal",
        description: "Convert distances across metric and imperial units.",
        units: ["Centimeter", "Meter", "Foot", "Inch"]
    },
    {
        slug: "weight",
        name: "Weight",
        icon: "fa-scale-balanced",
        description: "Switch between metric and imperial mass units.",
        units: ["Gram", "Kilogram", "Pound", "Ounce"]
    },
    {
        slug: "temperature",
        name: "Temperature",
        icon: "fa-temperature-low",
        description: "Move between Celsius, Fahrenheit and Kelvin.",
        units: ["Celsius", "Fahrenheit", "Kelvin"]
    },
    {
        slug: "speed",
        name: "Speed",
        icon: "fa-gauge-high",
        description: "Compare speeds across common velocity units.",
        units: ["Kilometer/hour", "Meter/second", "Mile/hour"]
    }
];

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", function (req, res) {
    res.redirect("/home");
});

app.get("/home", function (req, res) {
    res.render("home", { categories });
});

app.get("/:entityName", function (req, res) {
    const slug = lodash.lowerCase(req.params.entityName);
    const category = categories.find(function (item) {
        return item.slug === slug;
    });

    if (!category) {
        return res.status(404).render("failed");
    }

    res.render("convert", {
        Name: category.name,
        icon: category.icon,
        description: category.description,
        units: category.units
    });
});

app.listen(process.env.PORT || 5500, function () {
    console.log("Server started at port 5500");
});
