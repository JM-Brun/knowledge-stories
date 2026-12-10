#!/usr/bin/env python3
"""Monte-Carlo bias-variance experiment for Knowledge Stories day 12.

Reference run: n=40, sigma=0.8, repetitions=1000, grid=201, seed=20261210.
Both tree depths are fitted on the same training sample in each repetition.
The integrated decomposition is evaluated over X ~ Uniform(0, 1).
"""
from __future__ import annotations

import csv
from pathlib import Path

import numpy as np
import sklearn
from sklearn.tree import DecisionTreeRegressor

N_TRAIN = 40
SIGMA = 0.8
REPETITIONS = 1_000
GRID_POINTS = 201
SEED = 20261210
DEPTHS = (1, 8)


def integrate_uniform(values: np.ndarray, grid: np.ndarray) -> float:
    """Trapezoidal approximation to the integral over [0, 1]."""
    return float(np.sum((values[:-1] + values[1:]) * np.diff(grid) / 2.0))


def run() -> list[dict[str, float | int | str]]:
    rng = np.random.default_rng(SEED)
    grid = np.linspace(0.0, 1.0, GRID_POINTS)
    truth = np.sin(2.0 * np.pi * grid)
    predictions = {
        depth: np.empty((REPETITIONS, GRID_POINTS), dtype=float)
        for depth in DEPTHS
    }

    for repetition in range(REPETITIONS):
        x_train = rng.uniform(0.0, 1.0, size=N_TRAIN)
        y_train = (
            np.sin(2.0 * np.pi * x_train)
            + rng.normal(0.0, SIGMA, size=N_TRAIN)
        )
        x_matrix = x_train.reshape(-1, 1)
        grid_matrix = grid.reshape(-1, 1)

        # Paired design: both models see exactly the same sample per repetition.
        for depth in DEPTHS:
            model = DecisionTreeRegressor(
                max_depth=depth,
                min_samples_leaf=1,
                random_state=0,
            )
            model.fit(x_matrix, y_train)
            predictions[depth][repetition] = model.predict(grid_matrix)

    rows: list[dict[str, float | int | str]] = []
    noise = SIGMA**2
    for depth in DEPTHS:
        fitted = predictions[depth]
        mean_prediction = fitted.mean(axis=0)
        bias_squared = (mean_prediction - truth) ** 2
        variance = fitted.var(axis=0, ddof=0)
        mse = bias_squared + variance + noise

        row: dict[str, float | int | str] = {
            "max_depth": depth,
            "n_train": N_TRAIN,
            "sigma": SIGMA,
            "repetitions": REPETITIONS,
            "grid_points": GRID_POINTS,
            "seed": SEED,
            "integrated_bias_squared": integrate_uniform(bias_squared, grid),
            "integrated_variance": integrate_uniform(variance, grid),
            "integrated_noise": noise,
            "integrated_mse": integrate_uniform(mse, grid),
            "numpy": np.__version__,
            "scikit_learn": sklearn.__version__,
        }
        reconstructed = (
            float(row["integrated_bias_squared"])
            + float(row["integrated_variance"])
            + float(row["integrated_noise"])
        )
        if not np.isclose(float(row["integrated_mse"]), reconstructed, atol=1e-12):
            raise AssertionError("Integrated bias-variance decomposition failed.")
        rows.append(row)

    return rows


def main() -> None:
    rows = run()
    output = Path(__file__).with_name("jour-12-bias-variance-summary.csv")
    with output.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)

    for row in rows:
        print(
            f"depth={row['max_depth']}: "
            f"bias²={row['integrated_bias_squared']:.6f}, "
            f"variance={row['integrated_variance']:.6f}, "
            f"noise={row['integrated_noise']:.6f}, "
            f"MSE={row['integrated_mse']:.6f}"
        )
    print(f"CSV written to {output}")


if __name__ == "__main__":
    main()
