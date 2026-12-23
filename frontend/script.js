
const csvFile = document.getElementById("csvFile");
const fileName = document.getElementById("fileName");
const analyzeBtn = document.getElementById("analyzeBtn");
const message = document.getElementById("message");
const dashboard = document.getElementById("dashboard");

let monthlyChart = null;
let productChart = null;
let cityChart = null;
let cleanedCsv = "";
let allSalesRecords = [];
let currentSalesRecords = [];

// Display selected file names
csvFile.addEventListener("change", () => {
    const files = Array.from(csvFile.files);

    if (files.length > 0) {
        fileName.textContent = files.map(file => file.name).join(", ");
        message.textContent = "";
    } else {
        fileName.textContent = "No file selected";
    }
});

// Format numbers
function formatNumber(value) {
    return Number(value).toLocaleString("en-US", {
        maximumFractionDigits: 2
    });
}

// Create or update charts
function createChart(canvasId, type, labels, values, label) {
    const canvas = document.getElementById(canvasId);

    if (canvasId === "monthlyChart" && monthlyChart) {
        monthlyChart.destroy();
    }

    if (canvasId === "productChart" && productChart) {
        productChart.destroy();
    }

    if (canvasId === "cityChart" && cityChart) {
        cityChart.destroy();
    }

    const chart = new Chart(canvas, {
        type: type,
        data: {
            labels: labels,
            datasets: [{
                label: label,
                data: values,
                backgroundColor: [
                    "#7654d8",
                    "#24b8c5",
                    "#f3a64a",
                    "#4b8fe2",
                    "#e47ab1",
                    "#43b58c",
                    "#9b83e8"
                ],
                borderColor: "#ffffff",
                borderWidth: 2,
                borderRadius: type === "bar" ? 6 : 0,
                tension: 0.35,
                fill: type === "line"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: type === "doughnut",
                    position: "bottom"
                }
            },
            scales: type === "doughnut" ? {} : {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: value => value.toLocaleString()
                    }
                }
            }
        }
    });

    if (canvasId === "monthlyChart") monthlyChart = chart;
    if (canvasId === "productChart") productChart = chart;
    if (canvasId === "cityChart") cityChart = chart;
}

function updateDashboard(records) {
    if (!records || records.length === 0) {
        message.style.color = "#dc2626";
        message.textContent = "No sales records found for this date range.";
        return;
    }

    currentSalesRecords = records;

    const totalRevenue = records.reduce(
        (sum, row) => sum + Number(row.Total_Sales || 0), 0
    );

    const totalOrders = records.length;

    const totalQuantity = records.reduce(
        (sum, row) => sum + Number(row.Quantity || 0), 0
    );

    const averageSales = totalRevenue / totalOrders;

    document.getElementById("revenue").textContent =
        formatNumber(totalRevenue);

    document.getElementById("orders").textContent =
        formatNumber(totalOrders);

    document.getElementById("quantity").textContent =
        formatNumber(totalQuantity);

    document.getElementById("average").textContent =
        formatNumber(averageSales);

    // Monthly sales
    const monthlySales = {};

    // Product sales
    const productSales = {};

    // City sales
    const citySales = {};

    records.forEach(row => {
        const month = row.Date.substring(0, 7);

        monthlySales[month] =
            (monthlySales[month] || 0) + Number(row.Total_Sales || 0);

        productSales[row.Product] =
            (productSales[row.Product] || 0) + Number(row.Total_Sales || 0);

        citySales[row.City] =
            (citySales[row.City] || 0) + Number(row.Total_Sales || 0);
    });

    // Display monthly chart
    createChart(
        "monthlyChart",
        "line",
        Object.keys(monthlySales).sort(),
        Object.keys(monthlySales).sort().map(key => monthlySales[key]),
        "Monthly Revenue"
    );

    // Display top five products
    const sortedProducts = Object.entries(productSales)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    createChart(
        "productChart",
        "bar",
        sortedProducts.map(item => item[0]),
        sortedProducts.map(item => item[1]),
        "Sales"
    );

    // Display city chart
    createChart(
        "cityChart",
        "doughnut",
        Object.keys(citySales),
        Object.values(citySales),
        "City Sales"
    );

    // Update business insights
    const bestProduct = sortedProducts[0];
    const bestCity = Object.entries(citySales)
        .sort((a, b) => b[1] - a[1])[0];

    const bestMonth = Object.entries(monthlySales)
        .sort((a, b) => b[1] - a[1])[0];
        // Update Sales Performance Comparison Cards
document.getElementById("bestProduct").textContent =
    bestProduct ? bestProduct[0] : "-";

document.getElementById("bestCity").textContent =
    bestCity ? bestCity[0] : "-";

document.getElementById("bestMonth").textContent =
    bestMonth ? bestMonth[0] : "-";

    const insights = [
        `${bestProduct[0]} is the best-performing product with sales of ${formatNumber(bestProduct[1])}.`,
        `${bestCity[0]} is the highest-revenue city with sales of ${formatNumber(bestCity[1])}.`,
        `${bestMonth[0]} recorded the highest monthly revenue of ${formatNumber(bestMonth[1])}.`,
        `The average revenue per transaction is ${formatNumber(averageSales)}.`
    ];

    const insightsContainer =
        document.getElementById("insightsContainer");

    insightsContainer.innerHTML = "";

    const icons = ["🏆", "📍", "📈", "💰"];

    insights.forEach((insight, index) => {
        const card = document.createElement("div");
        card.className = "insight-card";

        const icon = document.createElement("div");
        icon.className = "insight-icon";
        icon.textContent = icons[index];

        const text = document.createElement("p");
        text.textContent = insight;

        card.appendChild(icon);
        card.appendChild(text);

        insightsContainer.appendChild(card);
    });
}


// Analyse uploaded CSV files
analyzeBtn.addEventListener("click", async () => {

    const files = Array.from(csvFile.files);

    if (files.length === 0) {
        message.style.color = "#dc2626";
        message.textContent = "Please select at least one CSV file.";
        return;
    }

    const invalidFiles = files.filter(file =>
        !file.name.toLowerCase().endsWith(".csv")
    );

    if (invalidFiles.length > 0) {
        message.style.color = "#dc2626";
        message.textContent = "Please select CSV files only.";
        return;
    }

    const formData = new FormData();

    files.forEach(file => {
        formData.append("files", file);
    });

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analysing...";
    message.style.color = "#7254d6";
    message.textContent = "Processing your sales data...";

    try {
        const response = await fetch("/api/analyze", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Analysis failed.");
        }

        // Store cleaned CSV
        cleanedCsv = result.cleaned_csv;
        allSalesRecords = result.sales_records;
        updateDashboard(allSalesRecords);
currentSalesRecords = allSalesRecords;

        const downloadBtn = document.getElementById("downloadCleanedBtn");
        downloadBtn.disabled = false;

        // Update KPI cards
        document.getElementById("revenue").textContent =
            formatNumber(result.total_revenue);

        document.getElementById("orders").textContent =
            formatNumber(result.total_orders);

        document.getElementById("quantity").textContent =
            formatNumber(result.total_quantity);

        document.getElementById("average").textContent =
            formatNumber(result.average_sales);

        // Update Data Cleaning Summary
        document.getElementById("originalRows").textContent =
            formatNumber(result.cleaning.original_rows);

        document.getElementById("missingValues").textContent =
            formatNumber(result.cleaning.missing_values);

        document.getElementById("duplicateRows").textContent =
            formatNumber(result.cleaning.duplicate_rows);

        document.getElementById("cleanedRows").textContent =
            formatNumber(result.cleaning.cleaned_rows);

        // Display automatic business insights
        const insightsContainer =
            document.getElementById("insightsContainer");

        insightsContainer.innerHTML = "";

        const insightIcons = ["🏆", "📍", "📈", "💰"];

        result.insights.forEach((insight, index) => {
            const card = document.createElement("div");
            card.className = "insight-card";

            const icon = document.createElement("div");
            icon.className = "insight-icon";
            icon.textContent = insightIcons[index] || "💡";

            const text = document.createElement("p");
            text.textContent = insight;

            card.appendChild(icon);
            card.appendChild(text);

            insightsContainer.appendChild(card);
        });

        // Monthly sales chart
        createChart(
            "monthlyChart",
            "line",
            Object.keys(result.monthly_sales),
            Object.values(result.monthly_sales),
            "Monthly Revenue"
        );

        // Top products chart
        createChart(
            "productChart",
            "bar",
            Object.keys(result.top_products),
            Object.values(result.top_products),
            "Sales"
        );

        // City-wise sales chart
        createChart(
            "cityChart",
            "doughnut",
            Object.keys(result.city_sales),
            Object.values(result.city_sales),
            "City Sales"
        );

        // Show dashboard
        dashboard.classList.remove("hidden");

        message.style.color = "#059669";
        message.textContent =
            `Analysis completed successfully! ${files.length} CSV file(s) processed.`;

        dashboard.scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        message.style.color = "#dc2626";
        message.textContent = error.message;
    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyse Sales Data";
    }
});

// Download cleaned CSV
document.getElementById("downloadCleanedBtn").addEventListener("click", () => {

    if (!cleanedCsv) {
        alert("Please analyse a CSV file first.");
        return;
    }

    const blob = new Blob([cleanedCsv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "cleaned_sales_data.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
});

// Apply date filter
document.getElementById("filterBtn").addEventListener("click", () => {
    if (allSalesRecords.length === 0) {
        message.style.color = "#dc2626";
        message.textContent = "Please analyse sales data first.";
        return;
    }

    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;

    if (startDate && endDate && startDate > endDate) {
        message.style.color = "#dc2626";
        message.textContent = "Start date cannot be after end date.";
        return;
    }

    const filteredRecords = allSalesRecords.filter(row => {
        const date = row.Date.substring(0, 10);

        return (!startDate || date >= startDate) &&
               (!endDate || date <= endDate);
    });

    updateDashboard(filteredRecords);

    if (filteredRecords.length > 0) {
        message.style.color = "#059669";
        message.textContent =
            `${filteredRecords.length} sales records found for the selected period.`;
    }
});

// Reset date filter
document.getElementById("resetFilterBtn").addEventListener("click", () => {
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";

    if (allSalesRecords.length > 0) {
        updateDashboard(allSalesRecords);

        message.style.color = "#059669";
        message.textContent = "Date filter reset. Showing all sales data.";
    }
});
