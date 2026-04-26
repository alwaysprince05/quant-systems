# Market Impact vs Distance Curve System

**dev/creator:** tubakhxn

## Project Overview
This project replicates research-style scatter and smooth regression plots to analyze how various trading metrics (such as returns, volatility, coverage, and activity) change with respect to distance. It generates synthetic data, applies smoothing (LOWESS), and visualizes the results in a clean, academic-style 2x2 grid using matplotlib.

## Features
- Synthetic data generation for four trading metrics
- Scatter plots with density shading and smooth regression curves
- Clean, publication-ready visualization
- High-resolution PNG output and interactive plot display

## How to Fork and Run
1. **Fork the repository** on GitHub (or copy the project folder).
2. **Clone your fork** to your local machine.
3. Ensure you have Python 3.8+ and `pip` installed.
4. (Recommended) Create and activate a virtual environment:
   ```sh
   python -m venv .venv
   # On Windows:
   .venv\Scripts\activate
   # On macOS/Linux:
   source .venv/bin/activate
   ```
5. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
6. Run the project:
   ```sh
   python market_impact_vs_distance.py
   ```
   This will display the plot and save a PNG file in the project folder.

## Relevant Wikipedia Links
- [Market impact](https://en.wikipedia.org/wiki/Market_impact)
- [Scatter plot](https://en.wikipedia.org/wiki/Scatter_plot)
- [Regression analysis](https://en.wikipedia.org/wiki/Regression_analysis)
- [LOWESS](https://en.wikipedia.org/wiki/Local_regression)
- [Volatility (finance)](https://en.wikipedia.org/wiki/Volatility_(finance))

---

For questions or contributions, please fork and submit a pull request!
