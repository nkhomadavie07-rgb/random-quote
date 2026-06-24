const quotes = [
    "Code is like humor. When you have to explain it, it's bad.",
    "Simplicity is the soul of efficiency.",
    "Fix the cause, not the symptom.",
    "Programs must be written for humans to read.",
    "First, solve the problem. Then write the code.",
    "The best error message is the one that never shows up.",
    "Security is not a product, it's a process."
]


function generateQuote(){
    const randomIndex = Math.floor(Math.random() * quotes.length)
    document.getElementById("quote").innerText = quotes[randomIndex];


}