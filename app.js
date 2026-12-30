(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function chartOptions(extra) {
    return Object.assign({
      responsive: false,
      animation: reducedMotion ? false : undefined,
      plugins: {
        legend: { display: true }
      }
    }, extra);
  }

  const covidContext = document.getElementById("covidChart").getContext("2d");
  new Chart(covidContext, {
    type: "line",
    data: {
      labels: ["Mar 2020", "Jun 2020", "Sep 2020", "Dic 2020", "Mar 2021", "Jun 2021", "Sep 2021", "Dic 2021"],
      datasets: [
        {
          label: "Contagios (miles)",
          data: [2, 20, 50, 100, 80, 60, 40, 20],
          borderColor: "#b85c38",
          backgroundColor: "rgba(184,92,56,0.15)",
          fill: true
        },
        {
          label: "Muertes (miles)",
          data: [0, 2, 8, 20, 18, 12, 8, 4],
          borderColor: "#2d5c8a",
          backgroundColor: "rgba(45,92,138,0.15)",
          fill: true
        }
      ]
    },
    options: chartOptions({
      plugins: {
        legend: { display: true },
        title: { display: false }
      },
      scales: {
        x: { title: { display: true, text: "Fecha" } },
        y: { title: { display: true, text: "Miles" } }
      }
    })
  });

  const movies = [
    { title: "The Shawshank Redemption", year: 1994, rating: 9.3, genre: "Drama" },
    { title: "The Godfather", year: 1972, rating: 9.2, genre: "Crime" },
    { title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action" },
    { title: "Pulp Fiction", year: 1994, rating: 8.9, genre: "Crime" },
    { title: "Forrest Gump", year: 1994, rating: 8.8, genre: "Drama" },
    { title: "Inception", year: 2010, rating: 8.8, genre: "Action" },
    { title: "Fight Club", year: 1999, rating: 8.8, genre: "Drama" },
    { title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi" },
    { title: "Goodfellas", year: 1990, rating: 8.7, genre: "Crime" },
    { title: "Se7en", year: 1995, rating: 8.6, genre: "Crime" }
  ];

  const movieBody = document.querySelector("#moviesTable tbody");
  movies.forEach((movie) => {
    const row = document.createElement("tr");
    [movie.title, movie.year, movie.rating, movie.genre].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = String(value);
      row.appendChild(cell);
    });
    movieBody.appendChild(row);
  });

  const genreCounts = movies.reduce((counts, movie) => {
    counts[movie.genre] = (counts[movie.genre] || 0) + 1;
    return counts;
  }, {});
  const genreContext = document.getElementById("genreChart").getContext("2d");
  new Chart(genreContext, {
    type: "bar",
    data: {
      labels: Object.keys(genreCounts),
      datasets: [{
        label: "Cantidad de películas",
        data: Object.values(genreCounts),
        backgroundColor: ["#b85c38", "#f0c45a", "#2d5c8a", "#6e7e64"]
      }]
    },
    options: chartOptions({
      plugins: { legend: { display: false } },
      scales: {
        x: { title: { display: true, text: "Género" } },
        y: { title: { display: true, text: "Cantidad" }, beginAtZero: true }
      }
    })
  });

  const habits = [
    { producto: "Café", frecuencia: "Diario", gasto: 2.5 },
    { producto: "Pan", frecuencia: "Semanal", gasto: 5 },
    { producto: "Streaming", frecuencia: "Mensual", gasto: 12 },
    { producto: "Transporte", frecuencia: "Diario", gasto: 3 },
    { producto: "Restaurante", frecuencia: "Semanal", gasto: 20 },
    { producto: "Libros", frecuencia: "Mensual", gasto: 15 }
  ];

  const habitBody = document.querySelector("#habitsTable tbody");
  habits.forEach((habit) => {
    const row = document.createElement("tr");
    [habit.producto, habit.frecuencia, habit.gasto].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = String(value);
      row.appendChild(cell);
    });
    habitBody.appendChild(row);
  });

  const habitsContext = document.getElementById("habitsChart").getContext("2d");
  new Chart(habitsContext, {
    type: "pie",
    data: {
      labels: habits.map((habit) => habit.producto),
      datasets: [{
        label: "Gasto promedio",
        data: habits.map((habit) => habit.gasto),
        backgroundColor: ["#b85c38", "#f0c45a", "#2d5c8a", "#6e7e64", "#7e5f79", "#8a9a5b"]
      }]
    },
    options: chartOptions({
      plugins: { legend: { position: "bottom" } }
    })
  });
})();
