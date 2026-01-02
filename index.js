const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieName");
const errorMsg = document.getElementById("error");
const poster = document.getElementById("poster");
const infoDiv = document.getElementById("info");

const API_KEY = "5d792e28";

// Clear UI on page load
resetUI();

// Search button click
searchBtn.addEventListener("click", () => {
  const movie = movieInput.value.trim();

  resetUI(); // clear old data

  if (!movie) {
    errorMsg.innerText = "Please enter a movie name";
    return;
  }

  fetchMovie(movie);
});

// Reset UI
function resetUI() {
  errorMsg.innerText = "";
  infoDiv.innerHTML = "";
  poster.style.display = "none";
  poster.src = "";
}

// Fetch movie
function fetchMovie(movie) {
  errorMsg.innerText = "Loading...";

  fetch(`https://www.omdbapi.com/?t=${movie}&apikey=${API_KEY}`)
    .then(res => res.json())
    .then(data => {
      if (data.Response === "False") {
        errorMsg.innerText = data.Error;
      } else {
        errorMsg.innerText = "";
        showMovie(data);
      }
    })
    .catch(() => {
      errorMsg.innerText = "Network error!";
    });
}

// Show movie (NO default poster)
function showMovie(movie) {
  if (movie.Poster && movie.Poster !== "N/A") {
    poster.src = movie.Poster;
    poster.style.display = "block";
  } else {
    poster.style.display = "none";
  }

  infoDiv.innerHTML = `
    <p><strong>Title:</strong> ${movie.Title}</p>
    <p><strong>Year:</strong> ${movie.Year}</p>
    <p><strong>Language:</strong> ${movie.Language}</p>
    <p><strong>Genre:</strong> ${movie.Genre}</p>
    <p><strong>IMDb Rating:</strong> ⭐ ${movie.imdbRating}</p>
  `;
}
