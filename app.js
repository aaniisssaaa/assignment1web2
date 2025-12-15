const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  // Validate
  if (!isFinite(weight) || !isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(`
      <!doctype html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <link rel="stylesheet" href="/styles.css">
        <title>Invalid input</title>
      </head>
      <body>
        <div class="container">
          <h1>Invalid input</h1>
          <p>Please provide positive numeric values for weight and height.</p>
          <a href="/" class="btn">Go back</a>
        </div>
      </body>
      </html>
    `);
  }

  const bmi = weight / (height * height);
  const bmiRounded = Math.round(bmi * 10) / 10; // one decimal

  let category = '';
  let className = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    className = 'underweight';
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = 'Normal weight';
    className = 'normal';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    className = 'overweight';
  } else {
    category = 'Obese';
    className = 'obese';
  }

  res.send(`
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <link rel="stylesheet" href="/styles.css">
      <title>BMI Result</title>
    </head>
    <body>
      <div class="container">
        <h1>Your BMI Result</h1>
        <div class="bmi-result ${className}">
          <p><strong>BMI:</strong> ${bmiRounded}</p>
          <p><strong>Category:</strong> ${category}</p>
        </div>
        <a href="/" class="btn">Calculate again</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
