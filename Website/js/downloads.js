/* ============================================================
   GameBox — Downloads catalog page logic
   Renders the game grid, powers search + genre filters.
   ============================================================ */
(function () {
    'use strict';

    const GAMES = window.GAMES_DATA || [];
    const grid = document.getElementById('catalogGrid');
    const searchInput = document.getElementById('searchInput');
    const filtersWrap = document.getElementById('filters');
    const resultCount = document.getElementById('resultCount');
    if (!grid) return;

    let activeGenre = 'All';
    let query = '';

    /* ---- Build the genre filter chips ---- */
    function buildFilters() {
        const genres = ['All', ...new Set(GAMES.map(g => g.genre))];
        filtersWrap.innerHTML = genres
            .map(genre => `<button class="filter-btn ${genre === activeGenre ? 'active' : ''}" data-genre="${genre}">${genre}</button>`)
            .join('');

        filtersWrap.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeGenre = btn.dataset.genre;
                filtersWrap.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
                render();
            });
        });
    }

    /* ---- Card markup ---- */
    function cardHTML(game, index) {
        const media = game.image ? `
            <div class="catalog-media">
                <img src="${escapeHTML(game.image)}" alt="Cover art for ${escapeHTML(game.name)}" class="catalog-thumb" loading="lazy">
            </div>` : `
            <div class="catalog-icon" style="color:${game.color}; border-color:${game.color}; box-shadow:0 0 18px ${game.color}55;">
                <i class="fas ${game.icon}" aria-hidden="true"></i>
            </div>`;

        return `
        <article class="catalog-card" style="animation-delay:${Math.min(index * 0.04, 0.6)}s">
            ${media}
            <h3 class="catalog-name">${game.name}</h3>
            <span class="catalog-genre">${game.genre}</span>
            <div class="catalog-meta">
                <span><i class="fas fa-calendar" aria-hidden="true"></i>${game.year}</span>
                <span><i class="fas fa-star" aria-hidden="true"></i>${game.rating.toFixed(1)}</span>
            </div>
            <a href="game.html?game=${game.id}" class="catalog-btn">
                <i class="fas fa-download" aria-hidden="true"></i> Download
            </a>
        </article>`;
    }

    function emptyHTML() {
        return `
        <div class="empty-state">
            <i class="fas fa-ghost" aria-hidden="true"></i>
            <h3>No games found</h3>
            <p>Try a different search term or genre.</p>
        </div>`;
    }

    /* ---- Filter + render ---- */
    function getFiltered() {
        const q = query.trim().toLowerCase();
        return GAMES.filter(g => {
            const matchGenre = activeGenre === 'All' || g.genre === activeGenre;
            const matchQuery = !q || g.name.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q);
            return matchGenre && matchQuery;
        });
    }

    function render() {
        const list = getFiltered();
        grid.innerHTML = list.length ? list.map((g, i) => cardHTML(g, i)).join('') : emptyHTML();
        const word = list.length === 1 ? 'game' : 'games';
        resultCount.innerHTML = `Showing <span>${list.length}</span> ${word}${activeGenre !== 'All' ? ` in <span>${activeGenre}</span>` : ''}${query ? ` for "<span>${escapeHTML(query)}</span>"` : ''}`;
    }

    function escapeHTML(str) {
        return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    /* ---- Search (debounced) ---- */
    let debounce;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
            query = e.target.value;
            render();
        }, 140);
    });

    /* ---- Init ---- */
    buildFilters();
    render();
})();
