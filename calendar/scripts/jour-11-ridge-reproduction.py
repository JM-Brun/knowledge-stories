"""Reproduce the synthetic Ridge experiment from calendar day 11.

Reference environment:
    numpy==2.3.5
    scikit-learn==1.8.0

The validation set selects alpha. The test set is evaluated only after
that selection and is never used to choose the hyperparameter.
"""
from importlib.metadata import version

import numpy as np
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import mean_squared_error
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

EXPECTED = {"numpy": "2.3.5", "scikit-learn": "1.8.0"}
for package, expected in EXPECTED.items():
    actual = version(package)
    if actual != expected:
        raise RuntimeError(f"{package}=={expected} required; found {actual}")

rng = np.random.default_rng(42)
x_train = np.sort(rng.uniform(0, 1, 18))[:, None]
y_train = np.sin(2 * np.pi * x_train[:, 0]) + rng.normal(0, 0.25, 18)
x_val = rng.uniform(0, 1, 2_000)[:, None]
y_val = np.sin(2 * np.pi * x_val[:, 0]) + rng.normal(0, 0.25, 2_000)
x_test = rng.uniform(0, 1, 2_000)[:, None]
y_test = np.sin(2 * np.pi * x_test[:, 0]) + rng.normal(0, 0.25, 2_000)

alphas = [0, 1e-8, 1e-7, 1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 0.1, 1, 10, 100]
models = {}
for alpha in alphas:
    estimator = LinearRegression() if alpha == 0 else Ridge(alpha=alpha)
    model = make_pipeline(
        PolynomialFeatures(12, include_bias=False),
        StandardScaler(),
        estimator,
    )
    model.fit(x_train, y_train)
    models[alpha] = model

selected_alpha = min(
    alphas,
    key=lambda alpha: mean_squared_error(
        y_val, models[alpha].predict(x_val)
    ),
)
if selected_alpha != 1e-4:
    raise AssertionError(f"Expected alpha=1e-4, got {selected_alpha}")

print("alpha selected on validation:", selected_alpha)
print("model, train MSE, validation MSE, test MSE")
for alpha in [0, selected_alpha, 1]:
    model = models[alpha]
    print(
        alpha,
        mean_squared_error(y_train, model.predict(x_train)),
        mean_squared_error(y_val, model.predict(x_val)),
        mean_squared_error(y_test, model.predict(x_test)),
        sep=", ",
    )
