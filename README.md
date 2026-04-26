# Quant Systems Dashboard

A premium, interactive web dashboard for visualizing and analyzing quantitative trading systems. This project transforms standalone Python modeling scripts into a unified "Fintech" web application with real-time interactivity.

## Features

- **Interactive 3D Risk Surface**: Rotate and explore multi-asset risk matrices in real-time.
- **Market Flow (Execution Tape)**: Track trade execution with details on size, price, side, and market impact.
- **Market Impact Analysis**: Real-time scatter plots with smooth regression curves.
- **Signal Decay Analyzer**: Predictive visualizations of alpha decay across multiple horizons.
- **Configuration Controls**: Interactive sliders to adjust alpha decay rates and market noise levels.
- **Premium UI**: Dark mode with glassmorphism, neon accents, and a "Bloomberg Terminal" feel.

## Technology Stack

- React 19
- Vite
- Three.js / React Three Fiber / React Three Drei (3D Visualizations)
- Recharts (2D Data Visualizations)
- Lucide React (Icons)
- Framer Motion (Animations)

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/alwaysprince05/quant-systems.git
   cd quant-systems/dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173/`

## Original Python Systems
The original Python visualization scripts (Market Impact, Risk Surface, Signal Decay) are still available in their respective directories in the root folder. They can be run independently using `matplotlib`.

## Contributor
- alwaysprince05
