
import pandas as pd
import numpy as np


def analyze_sales(df):

    # Original dataset information
    original_rows = len(df)
    original_columns = len(df.columns)

    # Clean column names
    df.columns = df.columns.str.strip()

    # Count missing values
    missing_values = int(df.isnull().sum().sum())

    # Count duplicate records
    duplicate_rows = int(df.duplicated().sum())

    # Remove duplicate records
    df = df.drop_duplicates().copy()

    # Remove records with missing values
    df = df.dropna().copy()

    if df.empty:
        raise ValueError("No valid records remain after data cleaning.")

    # Check required columns
    required_columns = ["Date", "Product", "Quantity", "Price", "City"]

    missing_columns = [
        col for col in required_columns if col not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            "Missing required columns: " + ", ".join(missing_columns)
        )

    # Convert data types
    df["Date"] = pd.to_datetime(df["Date"], errors="coerce")
    df["Quantity"] = pd.to_numeric(df["Quantity"], errors="coerce")
    df["Price"] = pd.to_numeric(df["Price"], errors="coerce")

    # Remove invalid records
    df = df.dropna(
        subset=["Date", "Product", "Quantity", "Price", "City"]
    ).copy()

    if df.empty:
        raise ValueError("No valid sales records found.")

    if (df["Quantity"] < 0).any() or (df["Price"] < 0).any():
        raise ValueError("Quantity and Price cannot be negative.")

    # Calculate sales
    df["Total_Sales"] = df["Quantity"] * df["Price"]

    # Key performance indicators
    total_revenue = df["Total_Sales"].sum()
    total_orders = len(df)
    total_quantity = df["Quantity"].sum()
    average_sales = df["Total_Sales"].mean()

    # Monthly sales
    df["Month"] = df["Date"].dt.strftime("%Y-%m")

    monthly_sales = (
        df.groupby("Month")["Total_Sales"]
        .sum()
        .to_dict()
    )

    # Top 5 products
    top_products = (
        df.groupby("Product")["Total_Sales"]
        .sum()
        .sort_values(ascending=False)
        .head(5)
        .to_dict()
    )

    # City-wise sales
    city_sales = (
        df.groupby("City")["Total_Sales"]
        .sum()
        .sort_values(ascending=False)
        .to_dict()
    )

    # Automatic Business Insights

    best_product = max(top_products, key=top_products.get)
    best_city = max(city_sales, key=city_sales.get)
    best_month = max(monthly_sales, key=monthly_sales.get)

    insights = [
        f"{best_product} is the best-performing product with sales of {top_products[best_product]:,.2f}.",
        f"{best_city} is the highest-revenue city with sales of {city_sales[best_city]:,.2f}.",
        f"{best_month} recorded the highest monthly revenue of {monthly_sales[best_month]:,.2f}.",
        f"The average revenue per transaction is {average_sales:,.2f}."
    ]

    return {
        "total_revenue": round(float(total_revenue), 2),
        "total_orders": int(total_orders),
        "total_quantity": int(total_quantity),
        "average_sales": round(float(average_sales), 2),
        "monthly_sales": monthly_sales,
        "top_products": top_products,
        "city_sales": city_sales,
        "insights": insights,
        "cleaning": {
            "original_rows": original_rows,
            "original_columns": original_columns,
            "missing_values": missing_values,
            "duplicate_rows": duplicate_rows,
            "cleaned_rows": len(df),
            "removed_rows": original_rows - len(df)
        },
        "cleaned_data": df
    }
