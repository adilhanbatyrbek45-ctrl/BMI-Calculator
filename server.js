
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

function errorPage(message) {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Error</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>Something went wrong</h1>
                <p class="error-message">${message}</p>
                <a href="/" class="button-link">Go back</a>
            </div>
        </div>
    </body>
    </html>
    `;
}

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/calculate-bmi", (req, res) => {
    const weightText = req.body.weight;
    const heightText = req.body.height;

    if (
        typeof weightText !== "string" ||
        typeof heightText !== "string" ||
        weightText.trim() === "" ||
        heightText.trim() === ""
    ) {
        return res.status(400).send(errorPage("Please enter both weight and height."));
    }

    const weight = Number(weightText);
    const height = Number(heightText);

    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(errorPage("Weight and height must be positive numbers."));
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    if (!Number.isFinite(bmi)) {
        return res.status(400).send(errorPage("Please enter valid measurements."));
    }

    const roundedBMI = Number(bmi.toFixed(1));

    let category = "";
    let resultClass = "";

    if (roundedBMI < 18.5) {
        category = "Underweight";
        resultClass = "underweight";
    } else if (roundedBMI < 25) {
        category = "Normal weight";
        resultClass = "normal";
    } else if (roundedBMI < 30) {
        category = "Overweight";
        resultClass = "overweight";
    } else {
        category = "Obese";
        resultClass = "obese";
    }

    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <div class="card result-card">
                <h1>Your BMI Result</h1>

                <p class="bmi-value">${roundedBMI}</p>

                <p class="result-category ${resultClass}">
                    ${category}
                </p>

                <p>Your weight: ${weight} kg</p>
                <p>Your height: ${height} cm</p>

                <a href="/" class="button-link">Calculate again</a>
            </div>
        </div>
    </body>
    </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
