const downloadBtn = document.getElementById('download-btn');
const statusEl = document.getElementById('status');
const usersContainer = document.getElementById('users-container');

// Функція повертає Promise з масивом випадкових користувачів
function fetchUsers(count = 5) {
    return fetch(`https://randomuser.me/api/?results=${count}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => data.results);
}

// Варіант 17 (137 mod 20): picture (1), city (4), cell (3), country (5), email (7)
function renderUsers(users) {
    usersContainer.innerHTML = '';

    users.forEach((user) => {
        const card = document.createElement('article');
        card.className = 'user-card';

        card.innerHTML = `
            <img src="${user.picture.large}" alt="User photo">
            <div class="user-info">
                <p><strong>City:</strong> ${user.location.city}</p>
                <p><strong>Cell:</strong> ${user.cell}</p>
                <p><strong>Country:</strong> ${user.location.country}</p>
                <p><strong>E-mail:</strong> ${user.email}</p>
            </div>
        `;

        usersContainer.appendChild(card);
    });
}

downloadBtn.addEventListener('click', () => {
    downloadBtn.disabled = true;
    statusEl.className = 'status';
    statusEl.textContent = 'loading...';

    fetchUsers(5)
        .then((users) => {
            renderUsers(users);
            statusEl.textContent = 'success!';
        })
        .catch((error) => {
            statusEl.className = 'status error';
            statusEl.textContent = `Помилка завантаження: ${error.message}`;
        })
        .finally(() => {
            downloadBtn.disabled = false;
        });
});