const API_KEY = '10fdfe16'; 

const searchform = document.querySelector('#searchForm');
const searchInput = document.querySelector('#searchInput');
const moviesGrid = document.querySelector('#moviesGrid');

const resultsInfo = document.querySelector('#resultsInfo');
const sortSelect = document.querySelector('#sortSelect');

let currentMovies = [];

// event listener
searchform.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm =searchInput.value.trim();
    if (searchTerm) {
        fetchMovies(searchTerm);
    }
});

// fetch movies from API
async function fetchMovies(searchTerm) {

    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`);
    const data = await res.json();

    if (data.Response === 'True') {
        currentMovies = data.Search;
        resultsInfo.textContent = `Showing: ${searchTerm}`;
        sortSelect.value = 'default';
        displayMovies(currentMovies);
    } else {
        resultsInfo.textContent = `Showing: ${searchTerm}`;
        moviesGrid.innerHTML = '<p>No movies found :(</p>';
        currentMovies = [];
    }
}

//Display movies in the grid
function displayMovies(movies){
    const movieResults = movies.map((movie) => {
        const poster = movie.Poster !== 'N/A' ? movie.Poster : '';

        return `
            <div class="movie-card">
                ${poster ? `<img class="movie-card__img" src="${poster}" alt="${movie.Title}">` : ''}
                <h2 class="movie-card__title">${movie.Title}</h2>
                <p class="movie-card__year">${movie.Year}</p>
            </div>
    `;
}).join('')

moviesGrid.innerHTML = movieResults;

}

//Sort Movies

sortSelect.addEventListener('change', (e) => {
    sortMovies(e.target.value)
});

function sortMovies(sortType) {
    let sortedMovies = [...currentMovies];

    if (sortType ==='a-z') {
        sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortType === 'z-a') {
        sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
    }else if (sortType === 'newest') {
        sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
    } else if (sortType === 'oldest') {
        sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
    }

    displayMovies(sortedMovies);

}

