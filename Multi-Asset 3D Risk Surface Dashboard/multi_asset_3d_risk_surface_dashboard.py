import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D  # noqa: F401 unused import
from matplotlib import cm

# --- 1. Simulate Data ---
np.random.seed(42)
n_assets = 9
n_years = 9

assets = [f"Asset {chr(65+i)}" for i in range(n_assets)]
years = np.arange(2015, 2015 + n_years)

# Smoothly varying data: combine sinusoids and trends
X, Y = np.meshgrid(np.arange(n_years), np.arange(n_assets))
Z = (
    10
    + 5 * np.sin(2 * np.pi * X / n_years)
    + 3 * np.cos(2 * np.pi * Y / n_assets)
    + 0.5 * X
    + 0.8 * Y
)

# --- 2. 3D Bar Plot ---
fig = plt.figure(figsize=(12, 8))
ax = fig.add_subplot(111, projection="3d")

# Bar positions and dimensions
xpos = X.flatten()
ypos = Y.flatten()
zpos = np.zeros_like(xpos)
dx = dy = 0.7
dz = Z.flatten()

# Normalize for colormap
norm = plt.Normalize(dz.min(), dz.max())
colors = cm.viridis(norm(dz))

# --- 3. Plot bars ---
ax.bar3d(
    xpos, ypos, zpos,
    dx, dy, dz,
    color=colors,
    alpha=0.85,
    shade=True,
    edgecolor='k',
    linewidth=0.3
)

# --- 4. Style axes ---
ax.set_xticks(np.arange(n_years) + dx/2)
ax.set_xticklabels(years, rotation=30, ha='right', fontsize=10)
ax.set_yticks(np.arange(n_assets) + dy/2)
ax.set_yticklabels(assets, fontsize=10)
ax.set_zlabel("Value", fontsize=12, labelpad=10)
ax.set_xlabel("Year", fontsize=12, labelpad=10)
ax.set_ylabel("Asset", fontsize=12, labelpad=10)

# --- 5. Camera and layout ---
ax.view_init(elev=28, azim=38)
ax.dist = 8  # tight perspective

plt.tight_layout()
plt.subplots_adjust(left=0.13, right=0.95, top=0.93, bottom=0.13)

# --- 6. Show and Save high-quality PNG ---
plt.savefig("multi_asset_3d_risk_surface_dashboard.png", dpi=300, bbox_inches='tight')
plt.show()
print("3D risk surface dashboard saved as multi_asset_3d_risk_surface_dashboard.png")
