//Валідація форми (Варіант 2 -> поля 1, 3, 4, 5, 6)

const form = document.getElementById('user-form');

const fields = [
    {
        id: 'pib',
        label: 'ПІБ',
        // Прізвище (літери, апостроф/дефіс), пробіл, ініціали Т.Т.
        regex: /^[А-ЯІЇЄҐа-яіїєґA-Za-z'-]{2,}\s[А-ЯІЇЄҐA-Z]\.[А-ЯІЇЄҐA-Z]\.$/
    },
    {
        id: 'group',
        label: 'Група',
        // ТТ-ЧЧ (наприклад, ІС-43)
        regex: /^[А-ЯІЇЄҐA-Z]{2}-\d{2}$/
    },
    {
        id: 'phone',
        label: 'Телефон',
        // (ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ
        regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/
    },
    {
        id: 'idcard',
        label: 'ID-card',
        // ТТ №ЧЧЧЧЧЧ
        regex: /^[А-ЯІЇЄҐA-Z]{2}\s№\d{6}$/
    },
    {
        id: 'faculty',
        label: 'Факультет',
        // ТТТТ (4 літери, наприклад, ФІОТ)
        regex: /^[А-ЯІЇЄҐA-Z]{4}$/
    }
];

form.addEventListener('submit', (event) => {
    event.preventDefault();
    let isAllValid = true;
    const resultData = [];

    fields.forEach((field) => {
        const input = document.getElementById(field.id);
        const value = input.value.trim();

        if (field.regex.test(value)) {
            input.classList.remove('error');
            input.classList.add('valid');
            resultData.push(`<p><strong>${field.label}:</strong> ${value}</p>`);
        } else {
            input.classList.remove('valid');
            input.classList.add('error');
            isAllValid = false;
        }
    });

    if (isAllValid) {
        const newWindow = window.open('', '_blank', 'width=420,height=320');
        if (newWindow) {
            newWindow.document.write(`
                <!DOCTYPE html>
                <html lang="uk">
                <head>
                    <meta charset="UTF-8">
                    <title>Введені дані</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
                        h2 { margin-top: 0; color: #2c3e50; }
                    </style>
                </head>
                <body>
                    <h2>Введені дані</h2>
                    ${resultData.join('')}
                </body>
                </html>
            `);
            newWindow.document.close();
        } else {
            alert('Дозвольте спливаючі вікна в браузері, щоб побачити результат.');
        }
    }
});

// Таблиця 6x6 (клітинка 29, dblClick -> варіант 7)

const TARGET_CELL = 29; // 137 mod 36 = 29
const table = document.getElementById('grid-table');
const colorPicker = document.getElementById('color-picker');

function getRandomColor() {
    const hex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    return `#${hex}`;
}

let cellNumber = 1;
for (let row = 0; row < 6; row++) {
    const tr = document.createElement('tr');

    for (let col = 0; col < 6; col++) {
        const td = document.createElement('td');
        td.textContent = cellNumber;

        if (cellNumber === TARGET_CELL) {
            const targetRowIndex = row;

            // Наведення -> випадковий колір
            td.addEventListener('mouseover', () => {
                td.style.backgroundColor = getRandomColor();
            });

            // Click -> колір із палітри
            td.addEventListener('click', () => {
                td.style.backgroundColor = colorPicker.value;
            });

            // dblClick (Варіант 7) -> зміна кольору рядків, починаючи з обраного, через один
            td.addEventListener('dblclick', () => {
                const selectedColor = colorPicker.value;
                const rows = table.querySelectorAll('tr');
                for (let r = targetRowIndex; r < rows.length; r += 2) {
                    const cells = rows[r].querySelectorAll('td');
                    cells.forEach((cell) => {
                        cell.style.backgroundColor = selectedColor;
                    });
                }
            });
        }

        tr.appendChild(td);
        cellNumber++;
    }

    table.appendChild(tr);
}