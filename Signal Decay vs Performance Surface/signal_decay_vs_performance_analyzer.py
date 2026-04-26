import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

# Simulation parameters
signal_strength = np.linspace(0, 1, 100)
time_horizon = np.linspace(1, 50, 100)
S, T = np.meshgrid(signal_strength, time_horizon)

# Returns decay model: exponential decay with time, scaled by signal strength
# You can adjust the decay_rate for different decay speeds
# Add a small noise for realism (optional)
decay_rate = 0.08
returns = S * np.exp(-decay_rate * (T - 1))

# Plotting
fig = plt.figure(figsize=(10, 7))
ax = fig.add_subplot(111, projection='3d')

# Surface plot
surf = ax.plot_surface(T, S, returns, cmap='coolwarm', edgecolor='none', antialiased=True, alpha=0.97)

# Contour projection on base (zdir='z', offset=returns.min())
contour = ax.contourf(T, S, returns, zdir='z', offset=returns.min(), cmap='coolwarm', alpha=0.7)

# Axis labels
ax.set_xlabel('Time Horizon', labelpad=15, fontsize=12)
ax.set_ylabel('Signal Strength', labelpad=15, fontsize=12)
ax.set_zlabel('Returns', labelpad=15, fontsize=12)

# Axis limits
ax.set_xlim(time_horizon.min(), time_horizon.max())
ax.set_ylim(signal_strength.min(), signal_strength.max())
ax.set_zlim(returns.min(), returns.max())

# Title
ax.set_title('Signal Decay vs Performance Surface', fontsize=15, pad=20)

# Color bar
fig.colorbar(surf, shrink=0.6, aspect=15, pad=0.1, label='Returns')

# Style tweaks
ax.view_init(elev=30, azim=135)
plt.tight_layout()

# Save as PNG
plt.savefig('signal_decay_vs_performance_surface.png', dpi=300, bbox_inches='tight')
# Show the plot interactively
plt.show()
