import pandas as pd
import numpy as np
import json
from sklearn.cluster import KMeans, AgglomerativeClustering
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score, davies_bouldin_score

def train_and_export():
    # Load dataset
    print("Loading Crop_recommendation.csv...")
    df = pd.read_csv('Crop_recommendation.csv')
    
    features = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
    X = df[features]
    
    # Standard Scaler
    print("Scaling features...")
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # Save scaler params
    scaler_params = {
        'mean': scaler.mean_.tolist(),
        'scale': scaler.scale_.tolist(),
        'var': scaler.var_.tolist()
    }
    
    # K-Means Clustering
    print("Running K-Means (k=4)...")
    kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
    df['kmeans_cluster'] = kmeans.fit_predict(X_scaled)
    
    km_centroids_scaled = kmeans.cluster_centers_.tolist()
    # Centroids in original space
    km_centroids_original = scaler.inverse_transform(kmeans.cluster_centers_).tolist()
    
    km_sil = float(silhouette_score(X_scaled, df['kmeans_cluster']))
    km_db = float(davies_bouldin_score(X_scaled, df['kmeans_cluster']))
    
    # Agglomerative Clustering
    print("Running Agglomerative Clustering (k=4)...")
    agg = AgglomerativeClustering(n_clusters=4, linkage='ward')
    df['agg_cluster'] = agg.fit_predict(X_scaled)
    
    agg_sil = float(silhouette_score(X_scaled, df['agg_cluster']))
    agg_db = float(davies_bouldin_score(X_scaled, df['agg_cluster']))
    
    # Cluster Profiles (K-Means)
    print("Generating cluster profiles...")
    cluster_profiles = {}
    for cluster_id in range(4):
        cluster_df = df[df['kmeans_cluster'] == cluster_id]
        
        profile = {}
        for feat in features:
            profile[feat] = {
                'mean': float(cluster_df[feat].mean()),
                'min': float(cluster_df[feat].min()),
                'max': float(cluster_df[feat].max()),
                'std': float(cluster_df[feat].std())
            }
        profile['sample_count'] = int(len(cluster_df))
        
        # Get crop label distribution in this cluster
        crop_counts = cluster_df['label'].value_counts()
        profile['crops'] = {crop: int(count) for crop, count in crop_counts.items()}
        
        cluster_profiles[cluster_id] = profile
        
    # Crop Catalog: For each unique crop, find its primary cluster and overall stats
    crop_catalog = {}
    unique_crops = df['label'].unique()
    for crop in unique_crops:
        crop_df = df[df['label'] == crop]
        # Primary cluster under K-Means
        primary_km_cluster = int(crop_df['kmeans_cluster'].mode()[0])
        primary_agg_cluster = int(crop_df['agg_cluster'].mode()[0])
        
        crop_stats = {}
        for feat in features:
            crop_stats[feat] = {
                'mean': float(crop_df[feat].mean()),
                'min': float(crop_df[feat].min()),
                'max': float(crop_df[feat].max())
            }
            
        crop_catalog[crop] = {
            'primary_kmeans_cluster': primary_km_cluster,
            'primary_agg_cluster': primary_agg_cluster,
            'stats': crop_stats,
            'sample_count': int(len(crop_df))
        }
        
    # Compile metadata
    metadata = {
        'features': features,
        'scaler': scaler_params,
        'kmeans': {
            'centroids_scaled': km_centroids_scaled,
            'centroids_original': km_centroids_original,
            'silhouette_score': km_sil,
            'davies_bouldin_index': km_db,
            'cluster_profiles': cluster_profiles
        },
        'agglomerative': {
            'silhouette_score': agg_sil,
            'davies_bouldin_index': agg_db
        },
        'crop_catalog': crop_catalog
    }
    
    # Save as JSON
    print("Writing metadata to model_metadata.json...")
    with open('model_metadata.json', 'w') as f:
        json.dump(metadata, f, indent=2)
        
    # Save as JS file for direct loading in static frontend
    print("Writing metadata to model_metadata.js...")
    with open('model_metadata.js', 'w') as f:
        f.write("const MODEL_METADATA = ")
        json.dump(metadata, f, indent=2)
        f.write(";\n")
        
    print("Success! Model trained and metadata files exported.")

if __name__ == '__main__':
    train_and_export()
