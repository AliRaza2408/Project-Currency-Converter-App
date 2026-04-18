// 👉 a currency exchange API gives latest exchange rates based on USD
// “This API gives current currency rates using USD as base.”
const API_URL = "https://open.er-api.com/v6/latest/USD" 
// 👉 So this API returns something like:
// {
//   "base": "USD",
//   "rates": {
//     "PKR": 278,
//     "EUR": 0.92,
//     "INR": 83
//   }
// }


// 👉 This is API (different service) Used for historical exchange rates (past data)
// “This API is used to get old (past) currency rates.”
const HISTORY_API_URL = "https://api.frankfurter.app"

// "CURRENCY_CODE": "COUNTRY_CODE"
let countryCode = {
    "AED": "AE", "AFN": "AF", "ALL": "AL", "AMD": "AM", "ANG": "AN", "AOA": "AO", "ARS": "AR",
    "AUD": "AU", "AWG": "AW", "AZN": "AZ", "BAM": "BA", "BBD": "BB", "BDT": "BD", "BGN": "BG",
    "BHD": "BH", "BIF": "BI", "BMD": "BM", "BND": "BN", "BOB": "BO", "BRL": "BR", "BSD": "BS",
    "BWP": "BW", "BZD": "BZ", "CAD": "CA", "CDF": "CD", "CHF": "CH", "CLP": "CL", "CNY": "CN",
    "COP": "CO", "CRC": "CR", "CUC": "CU", "CUP": "CU", "CVE": "CV", "CZK": "CZ", "DJF": "DJ",
    "DKK": "DK", "DOP": "DO", "DZD": "DZ", "EGP": "EG", "ERN": "ER", "ETB": "ET", "EUR": "FR",
    "FJD": "FJ", "FKP": "FK", "GBP": "GB", "GEL": "GE", "GGP": "GG", "GHS": "GH", "GIP": "GI",
    "GMD": "GM", "GNF": "GN", "GTQ": "GT", "GYD": "GY", "HKD": "HK", "HNL": "HN", "HRK": "HR",
    "HTG": "HT", "HUF": "HU", "IDR": "ID", "ILS": "IL", "INR": "IN", "IQD": "IQ", "IRR": "IR",
    "ISK": "IS", "JMD": "JM", "JOD": "JO", "JPY": "JP", "KES": "KE", "KGS": "KG", "KHR": "KH",
    "KMF": "KM", "KPW": "KP", "KRW": "KR", "KWD": "KW", "KYD": "KY", "KZT": "KZ", "LAK": "LA",
    "LBP": "LB", "LKR": "LK", "LRD": "LR", "LSL": "LS", "LYD": "LY", "MAD": "MA", "MDL": "MD",
    "MGA": "MG", "MKD": "MK", "MMK": "MM", "MNT": "MN", "MOP": "MO", "MUR": "MU", "MVR": "MV",
    "MWK": "MW", "MXN": "MX", "MYR": "MY", "MZN": "MZ", "NAD": "NA", "NGN": "NG", "NIO": "NI",
    "NOK": "NO", "NPR": "NP", "NZD": "NZ", "OMR": "OM", "PAB": "PA", "PEN": "PE", "PGK": "PG",
    "PHP": "PH", "PKR": "PK", "PLN": "PL", "PYG": "PY", "QAR": "QA", "RON": "RO", "RSD": "RS",
    "RUB": "RU", "RWF": "RW", "SAR": "SA", "SBD": "SB", "SCR": "SC", "SDG": "SD", "SEK": "SE",
    "SGD": "SG", "SHP": "SH", "SLL": "SL", "SOS": "SO", "SPL": "KN", "SRD": "SR", "STD": "ST",
    "SVC": "SV", "SYP": "SY", "SZL": "SZ", "THB": "TH", "TJS": "TJ", "TMT": "TM", "TND": "TN",
    "TOP": "TO", "TRY": "TR", "TTD": "TT", "TWD": "TW", "TZS": "TZ", "UAH": "UA", "UGX": "UG",
    "USD": "US", "UYU": "UY", "UZS": "UZ", "VEF": "VE", "VND": "VN", "VUV": "VU", "WST": "WS",
    "XAF": "CM", "XCD": "AG", "XDR": "MG", "XOF": "SN", "XPF": "PF", "YER": "YE", "ZAR": "ZA",
    "ZMW": "ZM", "ZWD": "ZW"
}

const fromSelect = document.getElementById("from-select")
const toSelect = document.getElementById("to-select")
const exchangeBtn = document.querySelector("form button")
const exchangeResult = document.querySelector(".result-container")
const errorDisplay = document.getElementById("error-message")
const swapIcon = document.querySelector(".swap_icon")

// Global Chart 
let chart;

// Intialize Dropdowns 
function initDropdowns() {
    for (let currency_code in countryCode) {
        // <option value="USD" selected>USD</option>
        let option1 = `<option value="${currency_code}" ${currency_code === "USD" ? "selected" : ""}> ${currency_code} </option>`
        
        // 👉 A built-in JavaScript method that: inserts HTML code into an element without removing existing content
        // "beforeend" = add at the end (inside the element)
        fromSelect.insertAdjacentHTML("beforeend", option1); 

        let option2 = `<option value="${currency_code}" ${currency_code === "PKR" ? "selected" : ""}> ${currency_code} </option>`;
        toSelect.insertAdjacentHTML("beforeend", option2);
    }

    loadFlag(fromSelect)
    loadFlag(toSelect)
}

// Flag Update Function 
function loadFlag(element) { // element is the dropdown value
    let code = element.value //👉 This gets the selected currency code

    if (countryCode[code]) { //“Does this currency exist in the mapping object?”
        let imgTag = element.parentElement.querySelector("img")
        imgTag.src = `https://flagsapi.com/${countryCode[code]}/flat/64.png`
    }

    // Example:
        // If code = "USD"
        // country_code["USD"] = "US"

        // Final URL: https://flagsapi.com/US/flat/64.png
        // 👉 That shows 🇺🇸 flag
}

// "change" → triggers when user selects a new option
fromSelect.addEventListener("change", e =>{
    // target is a property of the event object (e)
    // 👉 e.target = the HTML element that triggered the event
    loadFlag(e.target) //passing the dropdown that changed
})

toSelect.addEventListener("change", e =>{
    loadFlag(e.target)
})

swapIcon.addEventListener ('click', () => {
    let tempCode = fromSelect.value
    fromSelect.value = toSelect.value
    toSelect.value = tempCode
    loadFlag(fromSelect)
    loadFlag(toSelect)
})

window.addEventListener("load", ()=> {
    initDropdowns()
    renderHistory()
})

exchangeBtn.addEventListener("click", e => {
    e.preventDefault()
    getExchangeRate()
})


let curr_result = 0

// The function can handle waiting tasks (like API calls)
// It doesn’t freeze the webpage while running
// “This function will get exchange rates and may wait for data from the internet.”
async function getExchangeRate() {
    const amount_val = parseFloat(document.querySelector(".amount input").value) //👉 “Even if input type is number, JavaScript still reads it as a string, so we convert it to a number using parseFloat.”
    errorDisplay.style.display = "none" //👉 This means: “Hide the error message right now (at runtime)”

    // This block is doing input validation — it checks if the user entered a valid number and shows an error if not.
    if (isNaN(amount_val) || amount_val <= 0) {
        errorDisplay.innerText = "Please enter a valid amount"
        errorDisplay.style.display = "block"
        return
    }

    // This block handles a special case in your currency converter:
    // 👉 when the user selects the same currency in both “from” and “to”.
    if (fromSelect.value === toSelect.value) {
        exchangeResult.innerText = `${amount_val} ${fromSelect.value} = ${amount_val} ${toSelect.value}`
        curr_result = amount_val
        document.getElementById('graph-section').style.display = 'none'
        return
    }

    exchangeResult.innerText = "Getting Exchange Rate....."

    try {
        // 💡 await = “wait until data comes”
        let response = await fetch(API_URL) //👉 This: Sends request to API and Gets exchange rate data

        // Because fetch() does NOT throw error automatically for HTTP errors.
        // ok is a built-in property of the response object returned by fetch().
        // 👉 So you must manually check:
        // response.ok = true => If status is between 200–299 (success)
         // response.ok = false => If status lies outside the above range 
        if(!response.ok) {
            throw new Error("API Error")
        }
        

        let result = await response.json() // 👉 Converts API response → JavaScript object
        // for Example : 
        //     {
        //         base: "USD",
        //         rates: {
        //             PKR: 278,
        //             EUR: 0.92
        //         }
        //     }
        
        let rates = result.rates;
        // for example :
        // rates = {
        //     PKR: 278,
        //     EUR: 0.92
        // }

        // rates["USD"]
        let fromRate = rates[fromSelect.value]
        // rates ["PK"]
        let toRate = rates[toSelect.value]
        let totalExchange = (amount_val * toRate) / fromRate
        
        // .toFixed(2) 👉 Rounds to 2 decimal places
        exchangeResult.innerText = `${amount_val} ${fromSelect.value} = ${totalExchange.toFixed(2)} ${toSelect.value}`

        curr_result = totalExchange

        addToHistory(fromSelect.value, toSelect.value, amount_val, totalExchange.toFixed(2))

        loadGraph(fromSelect.value, toSelect.value)
    }

    catch(error) { // 👉 Runs when something fails inside try
        console.error(error) //👉 Shows error in browser console (for debugging)
        errorDisplay.innerText = "Network Error: check connection."
        errorDisplay.style.display = "block"
        exchangeResult.innerText = "Error"
    }
}

// Graph logic 
async function loadGraph(from, to) {
    try {
        const endDate = new Date() //👉 Gets today’s date
        const startDate = new Date()

        // 👉 This changes startDate to: ➡️ 7 days before today
        startDate.setDate(endDate.getDate() - 7)

        // 👉 In JavaScript, an ISO string is a standard format for date and time.
        // We use ISO format here because APIs understand it and it keeps dates consistent and error-free.
        // 👉 Output: 2026-04-17T18:45:30.000Z
        // T → separates date and time
        // Z → means UTC time (global time)
        const sDate = startDate.toISOString().split('T')[0] //👉 Splits the string at "T" => Result = ["2026-04-10", "14:35:20.000Z"]
        const eDate = endDate.toISOString().split('T')[0] //👉 [0] Takes the first part only

        // 👉 URL becomes: https://api.frankfurter.app/2026-04-10..2026-04-17?from=USD&to=PKR
        const res = await fetch(`${HISTORY_API_URL}/${sDate}..${eDate}?from=${from}&to=${to}`)
        

        if(!res.ok) throw new Error("History API Fail")
        
        const data = await res.json() //👉 Converts API response into JavaScript object
        // dates = {
        //     "rates": {
        //         "2026-04-10": { "PKR": 278 },
        //         "2026-04-11": { "PKR": 279 }
        //     }
        //  }

        // Object.keys() => 👉 It returns all keys of an object
        const labels = Object.keys(data.rates) // 👉 These are used for graph X-axis: Dates → labels and Values → exchange rates


        //map() is an array method that is used to transform each item in an array and create a new array.
        // data.rates["2026-04-10"]["PKR"] → 278
        // data.rates["2026-04-11"]["PKR"] → 279
        const values = labels.map(date => data.rates[date][to]) //👉 Loop through each date in labels
        // const values = labels.map(date => data.rates[date][to_select])
        renderChart(labels, values, from, to, false)

    }

    catch (error) {
        console.log("Using Simulated Data (Currency not supported by history API)")


        const labels = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Today"]

        const values = labels.map(() => {
            const variance = (Math.random() * 0.04) - 0.02
            return curr_result * (1 + variance)
        })

        renderChart(labels, values, from, to, true);
    }
}

function renderChart(labels, values, from, to, isSimulated) {

    if (chart) {
        chart.destroy()
    }

    // 2d 👉 Means: You want to draw a 2D graph/chart (like line chart, bar chart)
    // .getContext("2d"): 👉 This gets the drawing context of the canvas
    // 💡 Think of it like: Canvas = blank paper and Context = pen to draw on it ✏️
    const ctx = document.getElementById("rateChart").getContext("2d")
    document.getElementById('graph-section').style.display = 'block'

    chart = new Chart(ctx, { // Create a new chart, Draw it on ctx (canvas)
        type: "line", // 👉 This tells Chart.js: Draw a line graph. Other types: "bar" → bar chart and "pie" → pie chart
        data: {
            labels: labels, // 👉 These are shown on X-axis ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Today"]
            datasets: [{ // 👉 This defines: what data to plot and how it looks
                label: `${from} to ${to} Rate`, //👉 Example: USD to PKR Rate
                data: values, // 👉 Y-axis values Example: [278, 279, 277]
                borderColor: '#676EDA', // 👉 Color of the line
                backgroundColor: 'rgba(103, 110, 218, 0.1)', //👉 Light fill under the line
                borderWidth: 2, // Line thickness
                fill: true, // 👉 Enables shaded area under line (Fill under line)
                tension: 0.4, // 👉 Makes line smooth (curved) 0 → straight and 0.4 → smooth curve
                pointRadius: 3 // 👉 Small dots on each data point
            }]
        },
        options: { //👉 Controls chart behavior and design
            responsive: true, //👉 Chart adjusts to screen size
            plugins: {
                legend: { display: false }, // Hides the box at top (👉 Removes top label box)
                title: {
                    display: true,
                    text: `${from} to ${to} Trend`, // Main Chart Title (USD to PKR Trend)
                    font: { size: 16, family: 'Poppins' }, // Font styling
                    color: '#333', //Title color
                    padding: { bottom: 10 } //Spacing
                },
                tooltip: { enabled: true } //👉 Shows value when hovering on graph
            },
            scales: {
                x: {
                    display: true, // Show X axis (👉 Shows horizontal axis)
                    title: {
                        display: true,
                        text: isSimulated ? 'Simulated Days' : 'Dates', // X-Axis Label
                        font: { size: 12, weight: 'bold' }
                    },
                    grid: { display: false } // Hide grid lines for cleaner look
                },
                y: {
                    title: {
                        display: true,
                        text: 'Exchange Rate', // Y-Axis Label
                        font: { size: 12, weight: 'bold' }
                    },
                    grid: { color: '#f0f0f0' } //👉 Light background grid lines
                }
            }
        }
    });
}

// 🔥 Full flow
// Get old history
// Create new record
// Add it to top
// Keep only 5 items
// Save to localStorage
// Update UI
function addToHistory (from, to, amt, res) {
    // localStorage.getItem('history') → gets stored data (string)
    // JSON.parse() → converts string → JavaScript object array
    let history = JSON.parse(localStorage.getItem('history')) || []
    let newItem = {from, to, amt, res, time: new Date().toLocaleTimeString()}
    // 👉 Creates an object like:
    //     {
    //     from: "USD",
    //     to: "PKR",
    //     amt: 100,
    //     res: "27800",
    //     time: "10:45:12 PM" toLocaleTimeString() 👉 Gives current time in readable format
    //     }
    history.unshift(newItem) //👉 Adds item at beginning of array
    if (history.length > 5) history.pop() //👉 If more than 5 items: remove last item
    localStorage.setItem('history', JSON.stringify(history)); //👉 Converts array object → string and stores it
    renderHistory(); //👉 Calls another function to: display updated history on screen
}

function clearHistory() {
    localStorage.removeItem('history')
    renderHistory()
}

function renderHistory() {
    let list = document.querySelector('.history-list')
    list.innerHTML = ''
    let history = JSON.parse(localStorage.getItem('history'))

    if (history.length === 0) {
        list.innerHTML = `<li style = "font-size:12px; color:#aaa; text-align: center; padding:10px;">No History yet </li>`
        return
    }

    history.forEach(item => {
        let li = document.createElement('li')
        li.className = 'history-item'

        li.innerHTML = `
        <div>${item.amt} ${item.from} &rarr; ${item.res} ${item.to}</div>
        <div style="font-size:11px; color:#aaa;">${item.time}</div>`

        list.appendChild(li)
    });
}