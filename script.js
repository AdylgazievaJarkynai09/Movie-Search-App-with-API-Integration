(function () {
  const API_KEY = "d0a20835";

  const form = document.getElementById("form");
  const input = document.getElementById("query");
  const statusEl = document.getElementById("status");
  const results = document.getElementById("results");

  async function searchMovies(text) {
    if (!text) return;

    statusEl.textContent = "⏳ Ищем в киноархиве...";
    results.innerHTML = "";

    const url = "https://omdbapi.com" + "/?apikey=" + API_KEY + "&type=movie&s=" + encodeURIComponent(text);

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.Response === "False" || !data.Search) {
        statusEl.textContent = "😢 Ничего не найдено. Попробуй название по-английски.";
        return;
      }

      statusEl.textContent = "Найдено фильмов: " + data.totalResults;
      showMovies(data.Search);
    } catch (error) {
      statusEl.textContent = "⚠️ Ошибка сети. Проверь интернет.";
    }
  }

  function showMovies(movies) {
    let html = "";

    for (const movie of movies) {
      const poster = movie.Poster !== "N/A" ? movie.Poster : "";
      const imdbUrl = "https://imdb.com" + "/title/" + movie.imdbID + "/";

      html +=
        '<div class="movie">' +
          '<img src="' + poster + '" alt="Постер">' +
          '<div>' +
            '<h2>' + movie.Title + '</h2>' +
            '<div class="meta">★ ' + movie.Year + ' · ' + movie.Type + '</div>' +
            '<p>IMDb ID: ' + movie.imdbID + '</p>' +
            '<a href="' + imdbUrl + '" target="_blank">Открыть на IMDb</a>' +
          '</div>' +
        '</div>';
    }

    results.innerHTML = html;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    searchMovies(input.value.trim());
  });

  document.querySelectorAll(".genre").forEach(function (button) {
    button.addEventListener("click", function () {
      input.value = button.dataset.q;
      searchMovies(button.dataset.q);
    });
  });
})();
