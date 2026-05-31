# 🌱 Crop Rotation Advisor Using Clustering

A Machine Learning mini-project that uses **K-Means Clustering** and **Agglomerative Hierarchical Clustering** on soil nutrient and climate data to identify natural crop rotation groups.

> ⚠️ **🔴 IMPORTANT NOTE:** To run the project without any errors, make sure to run the project files in Google Colab and upload the CSV file provided in the files section on the left corner of the screen in Google Colab. If you still wish to run the project in Jupyter Notebook, then follow the steps given below to run it successfully in Jupyter Notebook for successful compilation and output.
---

# 📂 Project Structure

```text
Crop-Rotation-Advisor/
│
├── Crop_recommendation.csv
├── Crop_Rotation_Advisor.ipynb
├── README.md

```

---

# 📌 Project Overview

This project analyzes soil nutrients and environmental conditions to group crops into meaningful clusters for crop rotation planning.

The project includes:

- Data preprocessing
- Feature scaling
- K-Means Clustering
- Agglomerative Hierarchical Clustering
- PCA visualization
- Heatmaps
- Radar / Spider Chart
- Dendrogram
- Dashboard visualization
- Model comparison metrics

---

# ⚙️ Technologies Used

- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- SciPy
- Jupyter Notebook / Google Colab

---

# 🚨 Important Difference Between Google Colab and Jupyter Notebook

This notebook was originally developed in **Google Colab**.

When running locally in **Jupyter Notebook**, you may face some errors because Colab and Jupyter use different environments.

---

# ✅ Common Errors & Fixes

---

## 1. ModuleNotFoundError

Example:

```python
ModuleNotFoundError: No module named 'matplotlib'
```

### Cause

Required Python libraries are not installed in your local environment.

### Solution

Run the following command in CMD/Terminal:

```bash
pip install matplotlib seaborn scikit-learn scipy pandas numpy
```

OR inside Jupyter Notebook:

```python
!pip install matplotlib seaborn scikit-learn scipy pandas numpy
```

After installation:

- Restart the kernel
- Run all cells again from the top

---

# 2. FileNotFoundError

Example:

```python
FileNotFoundError: '/content/Crop_recommendation.csv'
```

### Cause

`/content/` is a Google Colab-specific directory.

It does NOT exist in local Jupyter Notebook.

---

## ✅ Fix

Replace:

```python
df = pd.read_csv('/content/Crop_recommendation.csv')
```

with:

```python
df = pd.read_csv('Crop_recommendation.csv')
```

Make sure the CSV file is placed in the SAME folder as the notebook.

---

# ✅ Correct Folder Setup

```text
project_folder/
│
├── Crop_recommendation.csv
├── Crop_Rotation_Advisor.ipynb
```

---

# 3. NameError Issues

Examples:

```python
NameError: name 'KMeans' is not defined
```

```python
NameError: name 'plt' is not defined
```

### Cause

The first import cell failed because required libraries were missing.

As a result:
- KMeans
- PCA
- plt
- seaborn
- AgglomerativeClustering

were never imported.

This creates a chain reaction of errors.

---

# ✅ Correct Way to Run the Notebook

Always run the notebook from the beginning.

In Jupyter:

```text
Kernel → Restart & Run All
```

Do NOT run random cells individually.

---

# 📊 Features Used

The clustering is based on:

- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)
- Temperature
- Humidity
- pH
- Rainfall

---

# 📈 Visualizations Included

- Correlation Heatmap
- Elbow Method Graph
- PCA Cluster Scatter Plot
- Cluster Profile Heatmap
- Radar / Spider Chart
- Crop Distribution Heatmap
- Dendrogram
- Final Dashboard

---

# 📌 Clustering Methods Used

## 1. K-Means Clustering

Used for:
- Fast clustering
- Well-separated groups
- Efficient large dataset handling

---

## 2. Agglomerative Hierarchical Clustering

Used for:
- Hierarchical relationship analysis
- Understanding cluster merging behavior
- Dendrogram visualization

---

# 📊 Evaluation Metrics

The models are evaluated using:

- Silhouette Score
- Davies-Bouldin Index

---

# 🌟 Output

The project generates:

- Cluster labels
- Visual dashboards
- Comparative model analysis
- Crop grouping insights

---

# 🚀 Future Improvements

Possible future enhancements:

- Real-time soil sensor integration
- AI-based crop recommendation engine
- Weather API integration
- Fertilizer optimization
- Market demand forecasting

---

# 👨‍💻 Developed Using AI Assistance

This project was designed and enhanced with AI-assisted development to create:
- Professional visualizations
- Optimized clustering workflow
- Clean dashboard design
- Improved presentation quality

---

# ✅ Final Notes

If the notebook gives errors locally:

1. Install required libraries
2. Fix dataset path
3. Restart kernel
4. Run all cells from top

After these fixes, the notebook should run successfully in both:
- Google Colab
- Jupyter Notebook
