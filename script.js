// Selecting DOM elements
const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');
const copyBtn = document.getElementById('copy');
const tweetBtn = document.getElementById('tweet');

// Function to fetch a random quote
async function getQuote() {
    quoteText.textContent = "Fetching quote...";
    authorText.textContent = "";
    try {
        const res = await fetch("https://type.fit/api/quotes");
        const data = await res.json();
        const random = data[Math.floor(Math.random() * data.length)];
        quoteText.textContent = `"${random.text}"`;
        authorText.textContent = random.author ? `— ${random.author}` : "- Unknown";
    } catch (error) {
        quoteText.textContent = "Oops! Couldn't fetch quote.";
        authorText.textContent = "";
        console.error("Error fetching quote:", error);
    }
}

// Function to copy the quote to clipboard
function copyQuote() {
    const textToCopy = `${quoteText.textContent} ${authorText.textContent}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
        alert("Quote copied to clipboard!");
    }).catch(err => {
        console.error("Failed to copy quote:", err);
    });
}

// Function to tweet the quote
function tweetQuote() {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(quoteText.textContent + " " + authorText.textContent)}`;
    window.open(tweetUrl, "_blank");
}

// Event listeners
newQuoteBtn.addEventListener('click', getQuote);
copyBtn.addEventListener('click', copyQuote);
tweetBtn.addEventListener('click', tweetQuote);

// Fetch initial quote on page load
getQuote();
