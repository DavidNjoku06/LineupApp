function searchPlayer(query) {
    const searchResults = document.getElementById('search-results');
    searchResults.innerHTML = '<div class="loading">🔍 Searching for players...</div>';

    fetch('/search-player', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: query })
    })
    .then(response => response.json())
    .then(data => {
        searchResults.innerHTML = ''; // Clear previous content

        if (data.players && data.players.length > 0) {
            data.players.forEach(player => {
                const playerDiv = document.createElement('div');
                playerDiv.classList.add('player-result');

                const playerImg = document.createElement('img');
                playerImg.src = player.photo;
                playerImg.alt = player.name;
                playerImg.classList.add('player-photo');

                const playerName = document.createElement('span');
                playerName.textContent = player.name;

                playerDiv.appendChild(playerImg);
                playerDiv.appendChild(playerName);

                playerDiv.addEventListener('click', () => {
                    const selectedDiv = document.querySelector(`[data-position="${selectedPosition}"]`);
                    if (selectedDiv) {
                        selectedDiv.innerHTML = `
                            <img src="${player.photo}" alt="${player.name}" class="player-photo">
                            <div class="player-name">${player.name}</div>
                        `;
                    }
                    document.getElementById('player-selection').style.display = 'none';
                });

                searchResults.appendChild(playerDiv);
            });
        } else {
            searchResults.innerHTML = '<div class="no-results">No players found</div>';
        }
    })
    .catch(error => {
        console.error('Error fetching players:', error);
        searchResults.innerHTML = '<div class="error">Error fetching players</div>';
    });
}
