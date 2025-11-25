# siqi-budget-visualization-sample

This repository contains a small front end data visualization demo implemented by **Siqi Guo**.

The goal is to show how I:

- load a JSON dataset in the browser
- render an accessible chart using Chart.js
- provide a text and table alternative for users who cannot rely on visual charts
- keep the structure simple enough to be used in a Government of Canada publishing workflow

---

## Features

- Semantic HTML layout with clear headings
- Line chart built with Chart.js, populated from a JSON file
- Data table that mirrors the chart data for precise values
- Short written summary of the chart for screen readers
- Simple, no build tools required structure

---

## Tech stack

- HTML5
- CSS
- JavaScript (vanilla ES6)
- Chart.js (loaded from CDN)

---

## Project structure

```text
index.html          Main page with chart and table
styles/main.css     Basic layout and styling
scripts/app.js      Logic to load JSON, render chart, and fill table
data/budget.json    Sample dataset used for the visualization
```
