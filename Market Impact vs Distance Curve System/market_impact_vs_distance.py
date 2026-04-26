import numpy as np
import matplotlib.pyplot as plt
from statsmodels.nonparametric.smoothers_lowess import lowess
from scipy.stats import gaussian_kde

# 1. Data Generation Function
def generate_data(n=300, random_state=42):
    np.random.seed(random_state)
    distance = np.random.uniform(0, 30, n)
    # Simulate 4 different metrics with different relationships to distance
    returns = 0.5 * np.sin(distance / 5) + 0.02 * distance + np.random.normal(0, 0.25, n)
    volatility = 0.03 * (distance - 15) ** 2 / 30 + np.random.normal(0, 0.15, n)
    coverage = 1 / (1 + np.exp(-(distance - 15) / 4)) + np.random.normal(0, 0.08, n)
    activity = np.cos(distance / 6) * 0.4 + 0.01 * distance + np.random.normal(0, 0.18, n)
    data = {
        "distance": distance,
        "returns": returns,
        "volatility": volatility,
        "coverage": coverage,
        "activity": activity,
    }
    return data

# 2. Smoothing Function (LOWESS)
def smooth_curve(x, y, frac=0.25):
    sorted_idx = np.argsort(x)
    x_sorted = x[sorted_idx]
    y_sorted = y[sorted_idx]
    smoothed = lowess(y_sorted, x_sorted, frac=frac, return_sorted=True)
    return smoothed[:, 0], smoothed[:, 1]

# 3. Plotting Function
def plot_market_impact_vs_distance(data, filename="market_impact_vs_distance.png"):
    metrics = [
        ("returns", "Returns"),
        ("volatility", "Volatility"),
        ("coverage", "Coverage"),
        ("activity", "Activity"),
    ]
    fig, axes = plt.subplots(2, 2, figsize=(10, 8), dpi=200)
    plt.subplots_adjust(hspace=0.25, wspace=0.25)
    scatter_color = "#7b8edb"  # soft blue
    scatter_color2 = "#a78edb"  # soft purple
    curve_color = "#d62728"     # smooth red

    for ax, (metric, label) in zip(axes.flat, metrics):
        x = data["distance"]
        y = data[metric]

        # Density shading
        xy = np.vstack([x, y])
        z = gaussian_kde(xy)(xy)
        idx = z.argsort()
        x_d, y_d, z_d = x[idx], y[idx], z[idx]
        ax.scatter(
            x_d, y_d, c=z_d, cmap="Blues", s=18, alpha=0.25, edgecolor="none", zorder=1
        )

        # Scatter points (on top, semi-transparent)
        ax.scatter(
            x, y, color=scatter_color if metric != "coverage" else scatter_color2,
            alpha=0.45, s=18, edgecolor="none", zorder=2
        )

        # Smooth regression curve
        x_smooth, y_smooth = smooth_curve(x, y, frac=0.22)
        ax.plot(
            x_smooth, y_smooth, color=curve_color, lw=2.2, zorder=3, alpha=0.95
        )

        # Style
        ax.set_xlabel("distance", fontsize=9)
        ax.set_ylabel("metric value", fontsize=9)
        ax.set_title(label, fontsize=10, pad=6)
        ax.grid(True, which="major", linestyle="--", linewidth=0.4, alpha=0.18)
        ax.tick_params(axis="both", which="major", labelsize=8)
        ax.set_xlim(0, 30)

    fig.suptitle("Market Impact vs Distance Curve System", fontsize=12, y=0.98)
    plt.tight_layout(rect=[0, 0, 1, 0.97])
    plt.savefig(filename, dpi=300, bbox_inches="tight")
    plt.show()
    plt.close(fig)

# --- Main Execution ---
if __name__ == "__main__":
    data = generate_data()
    plot_market_impact_vs_distance(data)
