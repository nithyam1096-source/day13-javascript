const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieResult = document.getElementById("movieResult");

// Replace with your OMDb API key
const API_KEY = "https://www.omdbapi.com/?apikey=564727fa&t=";

searchBtn.addEventListener("click", async () => {
  const movieTitle = movieInput.value.trim();

  if (!movieTitle) {
    movieResult.innerHTML = "<p>Please enter a movie title!</p>";
    return;
  }

  await fetchMovie(movieTitle);
});

async function fetchMovie(title) {
  try {
    const response = await fetch(`${API_KEY}${title}`);
    const data = await response.json();

    if (data.Response === "False") {
      movieResult.innerHTML = `<p>❌ Movie not found!</p>`;
      return;
    }

    displayMovie(data);
  } catch (error) {
    movieResult.innerHTML = `<p>Error fetching data. Please try again.</p>`;
  }
}

function displayMovie(movie) {
  movieResult.innerHTML = `
    <div class="movie-card">
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}" alt="${movie.Title}">
      <div class="movie-info">
        <h2>${movie.Title} (${movie.Year})</h2>
        <p><strong>Plot:</strong> ${movie.Plot}</p>
        <p><strong>Genre:</strong> ${movie.Genre}</p>
        <p><strong>Actors:</strong> ${movie.Actors}</p>
      </div>
    </div>
  `;
}
