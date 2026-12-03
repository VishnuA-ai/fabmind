# Model Documentation

## Wafer image analysis
The current implementation validates and preprocesses uploaded images. It does not load or claim a trained wafer defect model, and no wafer class is predicted without a compatible trained model.

## Sensor anomaly detection
Isolation Forest is configured by row contamination. Negative anomaly labels and scores are investigative signals, not verified failure probabilities.

## Experiment model
The research workflow uses a median/mode imputer, scaling or one-hot encoding, and RandomForestClassifier with a stratified 75/25 train/test split. Class metrics should be interpreted against the held-out test split.
