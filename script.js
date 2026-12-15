ibrahim adam
	
17:04 (1 minute ago)
	
	
to me
// Fetch and parse the CSV file from the data folder
async function loadCalculatorStats() {
  const container = document.getElementById("stats-container");

  try {
    const response = await fetch("data/calculator_usage.csv");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const csvText = await response.text();
    const stats = parseCSV(csvText);
    displayStats(stats);
  } catch (error) {
    console.error("Failed to load CSV data:", error);
    container.innerHTML = "<p>Error loading calculator usage data.</p>";
  }
}

// Convert CSV lines into an array of objects
function parseCSV(csv) {
  const lines = csv.trim().split("\n");
  const result = [];

  // Skip header row (index 0) and process data rows
  for (let i = 1; i < lines.length; i++) {
    const [operation, usageCount, avgResponseMs, successRate] = lines[i].split(",");
    if (operation) {
      result.push({
        Operation: operation.trim(),
        Usage_Count: parseInt(usageCount.trim(), 10),
        Avg_Response_ms: parseInt(avgResponseMs.trim(), 10),
        Success_Rate: successRate.trim()
      });
    }
  }

  return result;
}

// Render statistics into an HTML table
function displayStats(statsList) {
  const container = document.getElementById("stats-container");

  let tableHTML = `
    <table border="1" cellpadding="10" style="border-collapse: collapse; width: 100%; text-align: left;">
      <thead>
        <tr style="background-color: #f2f2f2;">
          <th>Operation</th>
          <th>Usage Count</th>
          <th>Avg Response (ms)</th>
          <th>Success Rate</th>
        </tr>
      </thead>
      <tbody>
  `;

  statsList.forEach(row => {
    tableHTML += `
      <tr>
        <td>${row.Operation}</td>
        <td>${row.Usage_Count}</td>
        <td>${row.Avg_Response_ms} ms</td>
        <td>${row.Success_Rate}</td>
      </tr>
    `;
  });

  tableHTML += `
      </tbody>
    </table>
  `;

  container.innerHTML = tableHTML;
}

document.addEventListener("DOMContentLoaded", loadCalculatorStats);

