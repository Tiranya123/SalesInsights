
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import pandas as pd

from analysis import analyze_sales

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")


@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/<path:filename>")
def frontend_files(filename):
    return send_from_directory(FRONTEND_DIR, filename)


@app.route("/api/analyze", methods=["POST"])
def analyze():

    files = request.files.getlist("files")

    if not files:
        return jsonify({"error": "Please upload at least one CSV file."}), 400

    try:
        dataframes = []

        for file in files:

            if file.filename == "":
                continue

            if not file.filename.lower().endswith(".csv"):
                return jsonify({
                    "error": f"{file.filename} is not a CSV file."
                }), 400

            df = pd.read_csv(file)

            if df.empty:
                continue

            dataframes.append(df)

        if not dataframes:
            return jsonify({"error": "No valid CSV data found."}), 400

        # Combine uploaded CSV files
        combined_data = pd.concat(dataframes, ignore_index=True)

        # Analyse combined data
        result = analyze_sales(combined_data)

        # Extract cleaned dataset
        cleaned_data = result.pop("cleaned_data")

        # Convert cleaned data into CSV
        result["cleaned_csv"] = cleaned_data.to_csv(index=False)

        # Prepare records for frontend date filtering
        records = cleaned_data.copy()
        records["Date"] = pd.to_datetime(
            records["Date"]
        ).dt.strftime("%Y-%m-%d")

        result["sales_records"] = records.to_dict(orient="records")

        # Uploaded file count
        result["uploaded_files"] = len(dataframes)

        return jsonify(result)

    except Exception as error:
        return jsonify({"error": str(error)}), 400


if __name__ == "__main__":
    app.run(debug=True, port=5000)
