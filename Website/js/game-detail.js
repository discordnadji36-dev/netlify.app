/* ============================================================
   GameBox — Game detail page logic
   Reads ?game=ID from the URL and renders the full download page.
   ============================================================ */
(function () {
    'use strict';

    const GAMES = window.GAMES_DATA || [];
    const PLATFORMS = window.PLATFORMS || [];
    const container = document.getElementById('detailContainer');
    if (!container) return;

    /* ---- Resolve which game from the URL ---- */
    const params = new URLSearchParams(window.location.search);
    const gameId = params.get('game');
    const game = GAMES.find(g => g.id === gameId);

    /* ---- Star rating helper ---- */
    function stars(rating) {
        const full = Math.round(rating / 2); // 10-scale → 5-scale
        let html = '';
        for (let i = 1; i <= 5; i++) {
            html += `<i class="fas fa-star${i <= full ? '' : '-half-alt'}" aria-hidden="true"></i>`;
        }
        return html;
    }

    function escapeHTML(str = '') {
        return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    /* ---- Related games (same genre, exclude current) ---- */
    function relatedHTML(game) {
        const related = GAMES.filter(g => g.genre === game.genre && g.id !== game.id).slice(0, 4);
        if (!related.length) return '';
        return `
        <h2 class="related-title">More ${game.genre} games</h2>
        <div class="related-grid">
            ${related.map(r => `
                <a href="game.html?game=${r.id}" class="related-card">
                    <div class="mini-icon" style="color:${r.color}; border-color:${r.color};">
                        ${r.image ? `<img src="${escapeHTML(r.image)}" alt="Cover art for ${escapeHTML(r.name)}" class="mini-image" loading="lazy">` : `<i class="fas ${r.icon}" aria-hidden="true"></i>`}
                    </div>
                    <h4>${r.name}</h4>
                    <div class="mini-genre">${r.genre}</div>
                </a>`).join('')}
        </div>`;
    }

    /* ---- 404 markup ---- */
    function notFound() {
        document.title = 'Game Not Found — GameBox';
        return `
        <div class="not-found">
            <div class="big-code">404</div>
            <h2>Game not found</h2>
            <p>We couldn't find the game you're looking for. It may have been removed or the link is incorrect.</p>
            <a href="downloads.html" class="btn btn-primary">
                <i class="fas fa-gamepad" aria-hidden="true"></i> Browse all games
            </a>
        </div>`;
    }

    /* ---- Full detail markup ---- */
    function detailHTML(game) {
        document.title = `Download ${game.name} — GameBox`;

        const platformNotes = {
            pc: 'Windows 10/11',
            ps4: 'PlayStation 4',
            xbox: 'Xbox One/Series'
        };

        return `
        <div class="detail-header">
            <div class="detail-icon" style="border-color:${game.color}; box-shadow:0 0 30px ${game.color}66;">
              ${game.image ? `<img src="${escapeHTML(game.image)}" alt="Cover art for ${escapeHTML(game.name)}" class="detail-image" loading="lazy">` : `<i class="fas ${game.icon}" aria-hidden="true"></i>`}
            </div>
            <div class="detail-titles">
                <span class="genre-tag">${game.genre}</span>
                <h1>${game.name}</h1>
                <div class="rating-row">
                    <span class="stars">${stars(game.rating)}</span>
                    <span><strong>${game.rating.toFixed(1)}</strong> / 10</span>
                    <span>•</span>
                    <span>${game.year}</span>
                </div>
            </div>
        </div>

        <div class="specs">
            <div class="spec-item">
                <i class="fas fa-calendar" aria-hidden="true"></i>
                <div class="spec-label">Release</div>
                <div class="spec-value">${game.year}</div>
            </div>
            <div class="spec-item">
                <i class="fas fa-hard-drive" aria-hidden="true"></i>
                <div class="spec-label">Size</div>
                <div class="spec-value">${game.size}</div>
            </div>
            <div class="spec-item">
                <i class="fas fa-star" aria-hidden="true"></i>
                <div class="spec-label">Rating</div>
                <div class="spec-value">${game.rating.toFixed(1)}</div>
            </div>
            <div class="spec-item">
                <i class="fas fa-tag" aria-hidden="true"></i>
                <div class="spec-label">Genre</div>
                <div class="spec-value">${game.genre}</div>
            </div>
        </div>

        <div class="detail-desc">
            <h2>About this game</h2>
            <p>${game.desc}</p>
        </div>

        <h2 class="platforms-title">Choose your platform to <span>download</span></h2>
        <div class="platforms-grid">
            ${PLATFORMS.map(p => {
                const url = game.platforms[p.key];
                const available = url && url !== '#';
                return `
                <div class="platform-card">
                    <i class="${p.icon} platform-icon-big" aria-hidden="true"></i>
                    <h3>${p.name}</h3>
                    <p class="platform-note">${available ? platformNotes[p.key] : 'Unavailable'}</p>
                    ${available
                        ? `<a href="${url}" class="platform-download-btn" target="_blank" rel="noopener">
                             <i class="fas fa-download" aria-hidden="true"></i> Download
                           </a>`
                        : `<span class="platform-download-btn disabled"><i class="fas fa-times" aria-hidden="true"></i> Unavailable</span>`
                    }
                </div>`;
            }).join('')}
        </div>

        ${relatedHTML(game)}
        `;
    }

    /* ---- Render ---- */
    container.innerHTML = game ? detailHTML(game) : notFound();
})();
