const API_KEY = "6d4f52a2";

let sortNewestFirst = true;
let currentMovies = [];

const container = document.getElementById("moviesContainer");
const searchInput = document.getElementById("searchInput");
const sortNav = document.getElementById("sortNav");

// ✅ ENTER KEY SEARCH
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchMovies();
  }
});

// ✅ SEARCH FUNCTION (called by button + Enter)
async function searchMovies() {
  const query = searchInput.value.trim();

  if (!query) return;

  container.innerHTML = "<p>Searching...</p>";

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`
    );

    const data = await response.json();

    if (data.Response === "True") {
      currentMovies = data.Search;
      displayMovies();
    } else {
      container.innerHTML = `<p>No movies found for "${query}"</p>`;
    }
  } catch (error) {
    container.innerHTML = "<p>Error connecting to the movie database.</p>";
    console.error(error);
  }
}

// ✅ DISPLAY MOVIES
function displayMovies() {
  container.innerHTML = "";

  // Sort by year
  currentMovies.sort((a, b) => {
    return sortNewestFirst
      ? parseInt(b.Year) - parseInt(a.Year)
      : parseInt(a.Year) - parseInt(b.Year);
  });

  currentMovies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie");

    movieCard.innerHTML = `
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
      <img 
        src="${movie.Poster !== "N/A" ? movie.Poster : ""}" 
        alt="${movie.Title}" 
        width="150"
      >
    `;

    container.appendChild(movieCard);
  });
}

// ✅ SORT FROM NAVBAR
sortNav.addEventListener("click", function (e) {
  e.preventDefault();
  sortNewestFirst = !sortNewestFirst;

  if (currentMovies.length > 0) {
    displayMovies();
  }
});