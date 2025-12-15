# BMI Calculator (Express)

A small Node.js + Express app that calculates BMI from user input (weight in kg, height in meters).

## What’s included

- `app.js` — Express server
- `public/index.html` — HTML form with client-side validation
- `public/styles.css` — Responsive styling and color-coded BMI result
- `package.json` — scripts and dependency declaration

## Run locally

1. Make sure Node.js (v14+) is installed. Check with:

```powershell
node -v
```

2. In the project folder (`c:\web2`) install dependencies:

```powershell
npm install
```

3. Start the server:

```powershell
npm start
```

4. Open http://localhost:3000 in your browser.

## Usage

- Enter weight in kilograms and height in meters.
- The app validates positive numbers (client & server).
- BMI categories: Underweight (<18.5), Normal (18.5–24.9), Overweight (25–29.9), Obese (>=30).

## Packaging

- To create a ZIP from Windows PowerShell:

```powershell
Compress-Archive -Path "C:\web2\*" -DestinationPath "C:\web2-bmi.zip"
```

Or push the folder to a GitHub repository and share the link.

## Notes

This is a small demo—no database, no authentication. Feel free to enhance with templates or client-side improvements.
