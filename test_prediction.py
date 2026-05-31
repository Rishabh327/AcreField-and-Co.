import numpy as np
import pandas as pd
import json
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

def verify_math():
    # Load dataset
    df = pd.read_csv('Crop_recommendation.csv')
    features = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
    X = df[features]
    
    # Fit original models
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
    kmeans.fit(X_scaled)
    
    # Load exported JSON parameters
    with open('model_metadata.json', 'r') as f:
        meta = json.load(f)
        
    mean = np.array(meta['scaler']['mean'])
    scale = np.array(meta['scaler']['scale'])
    centroids = np.array(meta['kmeans']['centroids_scaled'])
    
    # Perform manual prediction (JS style) on 500 random records
    sample_records = df.sample(500, random_state=123)
    
    match_count = 0
    total_count = 500
    
    for _, row in sample_records.iterrows():
        input_val = np.array([row[f] for f in features])
        
        # 1. Scale input
        scaled_val = (input_val - mean) / scale
        
        # 2. Calculate Euclidean distances to centroids
        distances = []
        for cent in centroids:
            dist = np.sqrt(np.sum((scaled_val - cent) ** 2))
            distances.append(dist)
            
        predicted_cluster = np.argmin(distances)
        
        # 3. Compare with scikit-learn prediction
        sklearn_scaled = scaler.transform(input_val.reshape(1, -1))
        sklearn_cluster = kmeans.predict(sklearn_scaled)[0]
        
        if predicted_cluster == sklearn_cluster:
            match_count += 1
            
    print(f"Validation Result: {match_count} / {total_count} matches.")
    if match_count == total_count:
        print("🎉 SUCCESS: Pure mathematical JS-style prediction matches scikit-learn 100.0% perfectly!")
    else:
        print("❌ FAILURE: Discrepancy found in predictions.")

if __name__ == '__main__':
    verify_math()
