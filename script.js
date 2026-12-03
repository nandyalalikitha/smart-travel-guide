/* SMART TRAVEL GUIDE - AUTOMATIC BUDGET ESTIMATOR */

/*
   All costs are approximate estimates in INR.
   Transport: per person, round trip from Hyderabad.
   Hotel: per room per night.
   Food, local transport and other: per person per day.
*/

const destinationCosts = {
    // India
    goa: { transport: 3500, hotel: 2500, food: 800, local: 500, other: 500 },
    manali: { transport: 3000, hotel: 2200, food: 700, local: 500, other: 400 },
    kerala: { transport: 3500, hotel: 2500, food: 800, local: 600, other: 500 },
    jaipur: { transport: 2500, hotel: 1800, food: 600, local: 400, other: 300 },
    ooty: { transport: 2500, hotel: 2000, food: 650, local: 450, other: 350 },
    mysuru: { transport: 1500, hotel: 1500, food: 500, local: 300, other: 250 },
    hyderabad: { transport: 500, hotel: 1800, food: 500, local: 300, other: 250 },
    varanasi: { transport: 3000, hotel: 1600, food: 500, local: 350, other: 300 },
    delhi: { transport: 2500, hotel: 2200, food: 700, local: 500, other: 350 },
    mumbai: { transport: 2000, hotel: 3000, food: 800, local: 600, other: 500 },
    bengaluru: { transport: 1200, hotel: 2200, food: 650, local: 450, other: 350 },
    chennai: { transport: 1500, hotel: 2000, food: 600, local: 400, other: 300 },
    kolkata: { transport: 2500, hotel: 1800, food: 550, local: 350, other: 300 },
    udaipur: { transport: 2500, hotel: 2200, food: 650, local: 400, other: 350 },
    shimla: { transport: 3500, hotel: 2500, food: 700, local: 500, other: 400 },
    rishikesh: { transport: 3000, hotel: 1800, food: 500, local: 350, other: 300 },
    darjeeling: { transport: 4000, hotel: 2200, food: 600, local: 450, other: 350 },
    pune: { transport: 1800, hotel: 2000, food: 600, local: 400, other: 300 },
    munnar: { transport: 3500, hotel: 2200, food: 650, local: 450, other: 350 },
    coorg: { transport: 2500, hotel: 2200, food: 600, local: 450, other: 350 },
    visakhapatnam: { transport: 1200, hotel: 1800, food: 500, local: 350, other: 250 },
    tirupati: { transport: 1000, hotel: 1600, food: 450, local: 300, other: 250 },
    hampi: { transport: 2000, hotel: 1500, food: 450, local: 300, other: 250 },
    leh: { transport: 7000, hotel: 3000, food: 800, local: 800, other: 500 },
    jodhpur: { transport: 3000, hotel: 1800, food: 550, local: 350, other: 300 },
    agra: { transport: 2500, hotel: 1800, food: 550, local: 350, other: 300 },
    amritsar: { transport: 3000, hotel: 1800, food: 550, local: 350, other: 300 },
    ayodhya: { transport: 3000, hotel: 1800, food: 500, local: 350, other: 300 },
    "andaman islands": { transport: 9000, hotel: 3000, food: 800, local: 700, other: 500 },

    // International
    dubai: { transport: 18000, hotel: 5000, food: 1800, local: 1000, other: 1000 },
    singapore: { transport: 22000, hotel: 6000, food: 1800, local: 900, other: 1000 },
    paris: { transport: 40000, hotel: 9000, food: 3000, local: 1500, other: 1500 },
    london: { transport: 45000, hotel: 10000, food: 3500, local: 1800, other: 1800 },
    bali: { transport: 22000, hotel: 4500, food: 1200, local: 800, other: 800 },
    maldives: { transport: 25000, hotel: 10000, food: 2500, local: 1500, other: 1500 },
    thailand: { transport: 18000, hotel: 4000, food: 1000, local: 700, other: 700 },
    switzerland: { transport: 45000, hotel: 12000, food: 3500, local: 2000, other: 2000 },
    "new york": { transport: 65000, hotel: 12000, food: 4000, local: 2000, other: 2000 },
    tokyo: { transport: 35000, hotel: 7000, food: 1800, local: 1000, other: 1000 },
    rome: { transport: 42000, hotel: 8000, food: 2800, local: 1400, other: 1200 },
    sydney: { transport: 45000, hotel: 9000, food: 3000, local: 1500, other: 1500 },
    "kuala lumpur": { transport: 18000, hotel: 3500, food: 1000, local: 600, other: 600 },
    istanbul: { transport: 30000, hotel: 5000, food: 1500, local: 800, other: 800 },
    cairo: { transport: 30000, hotel: 4000, food: 1000, local: 700, other: 700 },
    amsterdam: { transport: 45000, hotel: 9000, food: 3000, local: 1500, other: 1500 },
    malaysia: { transport: 18000, hotel: 3500, food: 1000, local: 600, other: 600 },
    japan: { transport: 35000, hotel: 7000, food: 1800, local: 1000, other: 1000 },
    "south korea": { transport: 35000, hotel: 6500, food: 1800, local: 900, other: 900 },
    australia: { transport: 45000, hotel: 9000, food: 3000, local: 1500, other: 1500 },
    "new zealand": { transport: 55000, hotel: 8500, food: 2500, local: 1500, other: 1500 },
    italy: { transport: 42000, hotel: 8000, food: 2800, local: 1400, other: 1200 },
    france: { transport: 40000, hotel: 9000, food: 3000, local: 1500, other: 1500 },
    greece: { transport: 42000, hotel: 8000, food: 2500, local: 1300, other: 1200 },
    indonesia: { transport: 22000, hotel: 4500, food: 1200, local: 800, other: 800 },
    vietnam: { transport: 20000, hotel: 3500, food: 900, local: 600, other: 600 },
    nepal: { transport: 10000, hotel: 2500, food: 700, local: 500, other: 400 },
    "sri lanka": { transport: 18000, hotel: 3500, food: 1000, local: 600, other: 600 },
    canada: { transport: 65000, hotel: 10000, food: 3500, local: 1800, other: 1800 },
    usa: { transport: 65000, hotel: 12000, food: 4000, local: 2000, other: 2000 }
};

/* Keep the latest calculation for the downloadable report. */
let latestBudgetReport = null;

const budgetForm = document.getElementById("budgetForm");

if (budgetForm) {
    const regionInput = document.getElementById("region");
    const destinationInput = document.getElementById("destination");
    const travelersInput = document.getElementById("travelers");
    const daysInput = document.getElementById("days");
    const budgetLimitInput = document.getElementById("budgetLimit");

    const transportInput = document.getElementById("transport");
    const hotelInput = document.getElementById("hotel");
    const foodInput = document.getElementById("food");
    const otherInput = document.getElementById("other");

    const estimateMessage = document.getElementById("estimateMessage");

    function formatRupees(amount) {
        return "₹" + amount.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });
    }

    function getDestinationRates(destination) {
        const key = destination.trim().toLowerCase();

        if (destinationCosts[key]) {
            return {
                rates: destinationCosts[key],
                preset: true
            };
        }

        if (regionInput && regionInput.value === "International") {
            return {
                rates: {
                    transport: 30000,
                    hotel: 6500,
                    food: 2000,
                    local: 1200,
                    other: 1000
                },
                preset: false
            };
        }

        return {
            rates: {
                transport: 2500,
                hotel: 1800,
                food: 600,
                local: 400,
                other: 300
            },
            preset: false
        };
    }

    function updateEstimatedExpenses() {
        const destination = destinationInput.value.trim();
        const travelers = Number(travelersInput.value);
        const days = Number(daysInput.value);

        if (!destination) {
            estimateMessage.textContent =
                "Enter a destination to see estimated expenses.";
            return false;
        }

        if (
            travelers < 1 ||
            days < 1 ||
            !Number.isInteger(travelers) ||
            !Number.isInteger(days) ||
            days > 365 ||
            travelers > 100
        ) {
            estimateMessage.textContent =
                "Enter a valid number of travellers and days.";
            return false;
        }

        const result = getDestinationRates(destination);
        const rates = result.rates;

        const transportTotal = rates.transport * travelers;
        const rooms = Math.ceil(travelers / 2);
        const nights = Math.max(days - 1, 0);
        const hotelTotal = rates.hotel * rooms * nights;

        const foodTotal = rates.food * travelers * days;
        const localTotal = rates.local * travelers * days;
        const otherTotal = rates.other * travelers * days;

        transportInput.value = transportTotal;
        hotelInput.value = hotelTotal;
        foodInput.value = foodTotal;
        otherInput.value = localTotal + otherTotal;

        if (result.preset) {
            estimateMessage.textContent =
                "Approximate preset estimate loaded for " +
                destination + ". You can edit the amounts.";
        } else {
            estimateMessage.textContent =
                "General " +
                (regionInput.value === "International"
                    ? "international"
                    : "India") +
                " estimate loaded for " + destination +
                ". Prices are approximate; edit them to suit your trip.";
        }

        return true;
    }

    // Update estimates when trip details change.
    destinationInput.addEventListener("input", updateEstimatedExpenses);
    travelersInput.addEventListener("input", updateEstimatedExpenses);
    daysInput.addEventListener("input", updateEstimatedExpenses);

    regionInput.addEventListener("change", function() {
        if (destinationInput.value.trim()) {
            updateEstimatedExpenses();
        }
    });

    // MAIN BUDGET CALCULATOR
    budgetForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!updateEstimatedExpenses()) {
            alert("Please enter a destination and valid trip details.");
            return;
        }

        const destination = destinationInput.value.trim();
        const travelers = Number(travelersInput.value);
        const days = Number(daysInput.value);
        const budgetLimit = Number(budgetLimitInput.value);

        if (
            !Number.isInteger(travelers) ||
            travelers < 1 ||
            travelers > 100 ||
            !Number.isInteger(days) ||
            days < 1 ||
            days > 365 ||
            !Number.isFinite(budgetLimit) ||
            budgetLimit <= 0
        ) {
            alert("Please enter valid travellers, days and budget limit.");
            return;
        }

        const transport = Number(transportInput.value);
        const hotel = Number(hotelInput.value);
        const food = Number(foodInput.value);
        const other = Number(otherInput.value);

        const expenses = [transport, hotel, food, other];

        if (expenses.some(value => !Number.isFinite(value) || value < 0)) {
            alert("Please enter valid, non-negative expense amounts.");
            return;
        }

        const totalCost = expenses.reduce((sum, value) => sum + value, 0);
        const perPerson = totalCost / travelers;
        const perPersonDay = perPerson / days;
        const remainingBalance = budgetLimit - totalCost;

        document.getElementById("displayDestination").textContent = destination;
        document.getElementById("totalExpenses").textContent = formatRupees(totalCost);
        document.getElementById("displayBudgetLimit").textContent = formatRupees(budgetLimit);
        document.getElementById("perPersonCost").textContent = formatRupees(perPerson);
        document.getElementById("perPersonDayCost").textContent = formatRupees(perPersonDay);

        const balanceMessage = document.getElementById("balanceMessage");

        if (remainingBalance > 0) {
            balanceMessage.textContent =
                "Remaining Balance: " + formatRupees(remainingBalance);
            balanceMessage.style.color = "#18794e";
        } else if (remainingBalance === 0) {
            balanceMessage.textContent =
                "Your entire budget has been used. No balance remains.";
            balanceMessage.style.color = "#a16207";
        } else {
            balanceMessage.textContent =
                "Budget Exceeded By: " +
                formatRupees(Math.abs(remainingBalance));
            balanceMessage.style.color = "#c62828";
        }

        /* FEATURE 1: EXPENSE BREAKDOWN CHART */

        const expenseItems = [
            { name: "Transport", value: transport, color: "#168dcc" },
            { name: "Accommodation", value: hotel, color: "#31b5a5" },
            { name: "Food", value: food, color: "#f4b942" },
            { name: "Other expenses", value: other, color: "#8a7de8" }
        ];

        const chartLegend = document.getElementById("chartLegend");
        const expenseChart = document.getElementById("expenseChart");

        let currentAngle = 0;
        const chartSegments = [];

        expenseItems.forEach(function(item) {
            const percentage = totalCost > 0
                ? (item.value / totalCost) * 100
                : 0;

            const nextAngle = currentAngle + percentage * 3.6;

            if (percentage > 0) {
                chartSegments.push(
                    item.color + " " + currentAngle + "deg " +
                    nextAngle + "deg"
                );
            }

            currentAngle = nextAngle;
        });

        expenseChart.style.background = totalCost > 0
            ? "conic-gradient(" + chartSegments.join(", ") + ")"
            : "#dceaf5";

        chartLegend.replaceChildren();

        expenseItems.forEach(function(item) {
            const row = document.createElement("p");
            const label = document.createElement("span");
            const amount = document.createElement("strong");
            const dot = document.createElement("span");

            dot.className = "chart-dot";
            dot.style.backgroundColor = item.color;

            label.appendChild(dot);
            label.appendChild(document.createTextNode(item.name));

            amount.textContent = formatRupees(item.value);

            row.appendChild(label);
            row.appendChild(amount);
            chartLegend.appendChild(row);
        });

        /* FEATURE 2: BUDGET STATUS AND PROGRESS BAR */

        const budgetStatus = document.getElementById("budgetStatus");
        const budgetProgress = document.getElementById("budgetProgress");
        const budgetProgressFill = document.getElementById("budgetProgressFill");
        const budgetProgressText = document.getElementById("budgetProgressText");

        const usedPercentage = (totalCost / budgetLimit) * 100;
        const displayedPercentage = Math.min(usedPercentage, 100);

        budgetProgressFill.style.width = displayedPercentage + "%";

        budgetProgress.setAttribute(
            "aria-valuenow",
            String(Math.round(displayedPercentage))
        );

        budgetProgressText.textContent =
            Math.round(usedPercentage) + "% of your budget used.";

        if (remainingBalance < 0) {
            budgetStatus.textContent =
                "⚠️ Over budget! You exceeded your limit by " +
                formatRupees(Math.abs(remainingBalance)) + ".";

            budgetStatus.className = "feature-output status-bad";
            budgetProgressFill.style.background = "#dc4545";
        } else if (usedPercentage >= 80) {
            budgetStatus.textContent =
                "⚠️ Budget almost reached! Consider reducing expenses.";

            budgetStatus.className = "feature-output status-warning";
            budgetProgressFill.style.background = "#e7a52b";
        } else {
            budgetStatus.textContent =
                "✅ Within budget! You still have " +
                formatRupees(remainingBalance) + " available.";

            budgetStatus.className = "feature-output status-good";
            budgetProgressFill.style.background =
                "linear-gradient(90deg, #19a9df, #126cb0)";
        }

        /* FEATURE 4: DAILY SPENDING ALLOWANCE */

        const dailyAllowance = document.getElementById("dailyAllowance");

        if (remainingBalance >= 0) {
            dailyAllowance.textContent =
                "You have " + formatRupees(remainingBalance) +
                " remaining. That is about " +
                formatRupees(remainingBalance / days) +
                " available per day for " + days + " days.";
        } else {
            dailyAllowance.textContent =
                "Your budget is exceeded by " +
                formatRupees(Math.abs(remainingBalance)) +
                ". There is no remaining daily allowance.";
        }

        /* Store this calculation for the report download. */

        latestBudgetReport = {
            destination: destination,
            region: regionInput.value,
            travelers: travelers,
            days: days,
            transport: transport,
            hotel: hotel,
            food: food,
            other: other,
            totalCost: totalCost,
            budgetLimit: budgetLimit,
            remainingBalance: remainingBalance,
            perPerson: perPerson,
            perPersonDay: perPersonDay
        };

        document.getElementById("budgetResult").hidden = false;

        document.getElementById("budgetResult").scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });

    /* FEATURE 5: DOWNLOAD BUDGET REPORT */

    document.getElementById("downloadBudgetReport")
        .addEventListener("click", function() {
            if (!latestBudgetReport) {
                alert("Please calculate your travel budget first.");
                return;
            }

            const report = latestBudgetReport;

            const lines = [
                "SMART TRAVEL GUIDE - BUDGET REPORT",
                "==================================",
                "Destination: " + report.destination,
                "Region: " + report.region,
                "Travellers: " + report.travelers,
                "Trip duration: " + report.days + " days",
                "",
                "EXPENSE BREAKDOWN",
                "Transport: " + formatRupees(report.transport),
                "Accommodation: " + formatRupees(report.hotel),
                "Food: " + formatRupees(report.food),
                "Other expenses: " + formatRupees(report.other),
                "Total estimated expenses: " + formatRupees(report.totalCost),
                "Budget limit: " + formatRupees(report.budgetLimit),
                "Remaining balance / over budget: " +
                    formatRupees(report.remainingBalance),
                "Cost per person: " + formatRupees(report.perPerson),
                "Cost per person per day: " +
                    formatRupees(report.perPersonDay),
                "",
                "Note: These are estimates, not live travel prices."
            ];

            const file = new Blob(
                [lines.join("\n")],
                { type: "text/plain;charset=utf-8" }
            );

            const url = URL.createObjectURL(file);
            const link = document.createElement("a");

            link.href = url;
            link.download = "travel-budget-report.txt";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);
        });

    /* FEATURE 3: COMPARE TWO DESTINATIONS */

    document.getElementById("compareDestinationsButton")
        .addEventListener("click", function() {
            const first = document.getElementById("compareDestination1")
                .value.trim();

            const second = document.getElementById("compareDestination2")
                .value.trim();

            const output = document.getElementById("comparisonResult");

            if (!first || !second) {
                output.textContent =
                    "Please enter both destinations to compare.";
                return;
            }

            if (first.toLowerCase() === second.toLowerCase()) {
                output.textContent =
                    "Please choose two different destinations.";
                return;
            }

            const travelers = Number(travelersInput.value);
            const days = Number(daysInput.value);

            if (
                !Number.isInteger(travelers) ||
                travelers < 1 ||
                travelers > 100 ||
                !Number.isInteger(days) ||
                days < 1 ||
                days > 365
            ) {
                output.textContent =
                    "Please enter valid travellers and trip duration.";
                return;
            }

            function estimateComparisonCost(place) {
                const rates = getDestinationRates(place).rates;
                const rooms = Math.ceil(travelers / 2);
                const nights = Math.max(days - 1, 0);

                return (
                    rates.transport * travelers +
                    rates.hotel * rooms * nights +
                    rates.food * travelers * days +
                    rates.local * travelers * days +
                    rates.other * travelers * days
                );
            }

            const firstCost = estimateComparisonCost(first);
            const secondCost = estimateComparisonCost(second);

            let message =
                first + ": " + formatRupees(firstCost) +
                " | " + second + ": " + formatRupees(secondCost) + ". ";

            if (firstCost < secondCost) {
                message += first + " is cheaper by " +
                    formatRupees(secondCost - firstCost) + ".";
            } else if (secondCost < firstCost) {
                message += second + " is cheaper by " +
                    formatRupees(firstCost - secondCost) + ".";
            } else {
                message += "Both have the same estimated cost.";
            }

            output.textContent = message;
        });
}


/* HOMEPAGE DESTINATION SEARCH - PRESERVED */

function searchDestination() {
    const searchInput = document.getElementById("destinationSearch");

    if (!searchInput) return;

    const destination = searchInput.value.trim();

    if (destination === "") {
        alert("Please enter a destination to search.");
        return;
    }

    window.location.href =
        "explore.html?destination=" + encodeURIComponent(destination);
}