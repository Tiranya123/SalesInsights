# 📊 SalesInsights – Sales Data Analysis Dashboard

An interactive Sales Data Analysis Dashboard built using **Python, Flask, Pandas, NumPy, Matplotlib, HTML, CSS and JavaScript**. This project transforms raw sales data into meaningful business insights through data cleaning, visualization and automated analysis.

## 🚀 Project Overview

SalesInsights helps businesses understand their sales performance by analysing CSV datasets. Users can upload sales records, clean data, explore interactive visualizations and identify important business trends through an intuitive dashboard.

The application supports multiple CSV uploads and date-based filtering, making sales analysis easier and more efficient.

## ✨ Key Features

### 1. Multiple CSV Upload
- Upload multiple CSV files simultaneously.
- Combine datasets for unified analysis.
- Display selected file names.

### 2. Data Cleaning and Preprocessing
- Identify missing values.
- Detect and remove duplicate records.
- Validate dates and numerical values.
- Handle invalid sales records.
- Display a data cleaning summary.

### 3. Interactive Sales Dashboard
Displays four important business KPIs:
- Total Revenue
- Total Orders
- Total Quantity Sold
- Average Revenue per Order

### 4. Data Visualization
Interactive charts provide insights into:
- Monthly Sales Trends
- Top Five Performing Products
- City-wise Sales Distribution

### 5. Business Insights
Automatically identifies:
- Best-performing product.
- Highest-revenue city.
- Best-performing sales month.
- Average revenue per transaction.

### 6. Date Range Filtering
- Filter sales records using start and end dates.
- Dynamically update KPIs and charts.
- Reset filters to view the complete dataset.

### 7. Sales Performance Comparison
Compare top-performing products, cities and sales months.

### 8. Export Cleaned Data
Download the processed and cleaned dataset as a CSV file for further analysis.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Main programming language |
| Flask | Backend development and API |
| Pandas | Data cleaning and manipulation |
| NumPy | Numerical operations |
| Matplotlib | Python-based data analysis and visualization |
| HTML5 | Dashboard structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Chart.js | Interactive dashboard charts |
| Git & GitHub | Version control and project hosting |
| Google Colab | Exploratory Data Analysis |

## 📂 Project Structure

```text
SalesInsights/
│
├── backend/
│   ├── app.py
│   ├── analysis.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── data/
│
├── notebooks/
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites
- Python 3.10 or later
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Tiranya123/SalesInsights.git
```

### Step 2: Navigate to the Project Folder

```bash
cd SalesInsights
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 4: Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### Step 5: Run the Application

```bash
python backend/app.py
```

### Step 6: Open the Dashboard

Open your browser and visit:

```text
http://127.0.0.1:5000
```

## 📈 How to Use

1. Launch the SalesInsights application.
2. Select one or more sales CSV files.
3. Click **Analyse Sales Data**.
4. Explore the generated KPI cards and visualizations.
5. Review the data cleaning summary and business insights.
6. Apply date filters to analyse a specific period.
7. Compare sales performance across products, cities and months.
8. Download the cleaned dataset for further use.

## 📄 Dataset Format

The application expects CSV files containing the following required columns:

| Column | Description |
|---|---|
| Date | Sales transaction date |
| Product | Product name |
| Quantity | Number of items sold |
| Price | Unit price |
| City | Sales location |

**Example:**

```csv
Date,Product,Quantity,Price,City
2026-01-05,Laptop,2,150000,Colombo
2026-01-08,Keyboard,5,4500,Kandy
2026-02-12,Monitor,3,35000,Galle
```

## 🎯 Project Objectives

- Develop practical skills in Python-based data analysis.
- Understand data cleaning and preprocessing techniques.
- Transform raw datasets into meaningful business information.
- Create interactive data visualizations.
- Generate actionable insights from sales data.
- Develop a complete frontend and backend data analysis application.

## 🔮 Future Improvements

- Predictive sales forecasting using Machine Learning.
- Advanced product and customer segmentation.
- Monthly and yearly sales comparison.
- PDF and Excel report generation.
- More advanced interactive filtering options.

## 👩‍💻 Developer

**Tiranya Methyanie**

Computer Engineering Undergraduate

General Sir John Kotelawala Defence University (KDU)

GitHub: [@Tiranya123](https://github.com/Tiranya123)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Developed as part of an AI & ML Internship Project.**