const quotes = [
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "Courage",
  },
  {
    text: "Push yourself, because no one else is going to do it for you.",
    author: "Unknown",
    category: "Discipline",
  },
  {
    text: "Great things never come from comfort zones.",
    author: "Unknown",
    category: "Growth",
  },
  {
    text: "Success doesn't just find you. You have to go out and get it.",
    author: "Unknown",
    category: "Success",
  },
  {
    text: "Don't stop when you're tired. Stop when you're done.",
    author: "Marilyn Monroe",
    category: "Resilience",
  },
  {
    text: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln",
    category: "Discipline",
  },
  {
    text: "A little progress each day adds up to big results.",
    author: "Satya Nani",
    category: "Growth",
  },
  {
    text: "You do not have to be fearless. Just do it afraid.",
    author: "Charity Vance",
    category: "Courage",
  },
  {
    text: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier",
    category: "Success",
  },
  {
    text: "Rock bottom became the solid foundation on which I rebuilt my life.",
    author: "J.K. Rowling",
    category: "Resilience",
  },
  {
    text: "Dreams don't work unless you do.",
    author: "John C. Maxwell",
    category: "Discipline",
  },
  {
    text: "Growth begins when we start to accept our own weakness.",
    author: "Jean Vanier",
    category: "Growth",
  },
  {
    text: "Courage starts with showing up and letting ourselves be seen.",
    author: "Brene Brown",
    category: "Courage",
  },
  {
    text: "Opportunities don't happen. You create them.",
    author: "Chris Grosser",
    category: "Success",
  },
  {
    text: "The human capacity for burden is like bamboo, far more flexible than you'd ever believe at first glance.",
    author: "Jodi Picoult",
    category: "Resilience",
  },
  {
    text: "Stay focused, go after your dreams and keep moving toward your goals.",
    author: "LL Cool J",
    category: "Discipline",
  },
  {
    text: "What we fear of doing most is usually what we most need to do.",
    author: "Tim Ferriss",
    category: "Courage",
  },
  {
    text: "Be not afraid of growing slowly; be afraid only of standing still.",
    author: "Chinese Proverb",
    category: "Growth",
  },
  {
    text: "There are no secrets to success. It is the result of preparation, hard work, and learning from failure.",
    author: "Colin Powell",
    category: "Success",
  },
  {
    text: "You may have to fight a battle more than once to win it.",
    author: "Margaret Thatcher",
    category: "Resilience",
  },
  {
    text: "Small disciplines repeated with consistency every day lead to great achievements gained slowly over time.",
    author: "John C. Maxwell",
    category: "Discipline",
  },
  {
    text: "If there is no struggle, there is no progress.",
    author: "Frederick Douglass",
    category: "Growth",
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
    category: "Courage",
  },
  {
    text: "Success is getting what you want. Happiness is wanting what you get.",
    author: "Dale Carnegie",
    category: "Success",
  },
  {
    text: "Hard times may have held you down, but they will not last forever.",
    author: "Joel Osteen",
    category: "Resilience",
  },
];

const quoteEl = document.getElementById("quote");
const quoteAuthorEl = document.getElementById("quote-author");
const quoteCategoryEl = document.getElementById("quote-category");
const quoteCounterEl = document.getElementById("quote-counter");
const statusMessageEl = document.getElementById("status-message");
const favoritesCountEl = document.getElementById("favorites-count");
const currentFilterEl = document.getElementById("current-filter");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyQuoteBtn = document.getElementById("copy-quote-btn");
const favoriteBtn = document.getElementById("favorite-btn");
const filterRow = document.getElementById("filter-row");
const quoteCard = document.querySelector(".quote-card");

const FAVORITES_KEY = "favoriteQuotes";
let currentCategory = "All";
let currentQuote = null;
let filteredQuotes = [...quotes];

function getFavoriteQuotes() {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
}

function saveFavoriteQuotes(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function updateFavoritesCount() {
  const totalFavorites = getFavoriteQuotes().length;
  favoritesCountEl.textContent = `${totalFavorites} favorite${totalFavorites === 1 ? "" : "s"}`;
}

function getRandomQuote() {
  if (filteredQuotes.length === 0) {
    filteredQuotes = [...quotes];
  }

  const availableQuotes = filteredQuotes.filter(
    (quote) => quote.text !== currentQuote?.text,
  );
  const source = availableQuotes.length > 0 ? availableQuotes : filteredQuotes;
  const index = Math.floor(Math.random() * source.length);
  return source[index];
}

function renderQuote(quote) {
  currentQuote = quote;
  quoteCard.classList.remove("is-changing");
  void quoteCard.offsetWidth;
  quoteCard.classList.add("is-changing");

  quoteEl.textContent = `"${quote.text}"`;
  quoteAuthorEl.textContent = `- ${quote.author}`;
  quoteCategoryEl.textContent = quote.category;
  quoteCounterEl.textContent = `Quote ${quotes.indexOf(quote) + 1} of ${quotes.length}`;
  currentFilterEl.textContent =
    currentCategory === "All" ? "All quotes" : `${currentCategory} quotes`;

  const favoriteQuotes = getFavoriteQuotes();
  const isFavorite = favoriteQuotes.includes(quote.text);
  favoriteBtn.classList.toggle("is-favorite", isFavorite);
  favoriteBtn.textContent = isFavorite ? "Saved" : "Save Favorite";
}

function showQuoteWithDelay() {
  quoteEl.textContent = "Loading fresh motivation...";
  quoteAuthorEl.textContent = "Please wait";

  setTimeout(() => {
    const nextQuote = getRandomQuote();
    renderQuote(nextQuote);
    statusMessageEl.textContent = "Fresh quote loaded. Keep going.";
  }, 350);
}

function setCategory(category) {
  currentCategory = category;
  filteredQuotes =
    category === "All"
      ? [...quotes]
      : quotes.filter((quote) => quote.category === category);

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  statusMessageEl.textContent =
    category === "All"
      ? "Showing every quote in the collection."
      : `Showing ${filteredQuotes.length} ${category.toLowerCase()} quote${filteredQuotes.length === 1 ? "" : "s"}.`;

  renderQuote(getRandomQuote());
}

async function copyQuote() {
  if (!currentQuote) return;

  const quoteText = `"${currentQuote.text}" - ${currentQuote.author}`;

  try {
    await navigator.clipboard.writeText(quoteText);
    statusMessageEl.textContent = "Quote copied to clipboard.";
  } catch (error) {
    statusMessageEl.textContent =
      "Copy failed. Your browser may block clipboard access.";
  }
}

function toggleFavorite() {
  if (!currentQuote) return;

  const favorites = getFavoriteQuotes();
  const isFavorite = favorites.includes(currentQuote.text);
  const nextFavorites = isFavorite
    ? favorites.filter((text) => text !== currentQuote.text)
    : [...favorites, currentQuote.text];

  saveFavoriteQuotes(nextFavorites);
  updateFavoritesCount();
  renderQuote(currentQuote);
  statusMessageEl.textContent = isFavorite
    ? "Removed from favorites."
    : "Saved to favorites.";
}

newQuoteBtn.addEventListener("click", showQuoteWithDelay);
copyQuoteBtn.addEventListener("click", copyQuote);
favoriteBtn.addEventListener("click", toggleFavorite);

filterRow.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  setCategory(button.dataset.category);
});

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    showQuoteWithDelay();
  }
});

updateFavoritesCount();
setCategory("All");
