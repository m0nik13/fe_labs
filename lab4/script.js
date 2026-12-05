const eighthElement = document.getElementById('el-8');
eighthElement.addEventListener('click', () => {
    eighthElement.classList.toggle('active-first');
});

const ninthElement = document.querySelector('.el-9');
ninthElement.addEventListener('click', () => {
    ninthElement.classList.toggle('active-second');
});

//Керування зображенням

const imageContainer = document.getElementById('image-container');
const btnAdd = document.getElementById('btn-add');
const btnZoomIn = document.getElementById('btn-zoom-in');
const btnZoomOut = document.getElementById('btn-zoom-out');
const btnDelete = document.getElementById('btn-delete');

//Повертає останнє зображення в контейнері (щоб збільшувати/зменшувати/видаляти актуальне)
function getLastImage() {
    const images = imageContainer.querySelectorAll('img');
    return images.length > 0 ? images[images.length - 1] : null;
}

//Додати зображення
btnAdd.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = 'https://kyivcity.gov.ua/';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    const img = document.createElement('img');
    img.src = 'kyiv.jpg';
    img.alt = 'Панорама міста Київ';
    img.width = 600;

    link.appendChild(img);
    imageContainer.appendChild(link);
});

//Збільшити зображення
btnZoomIn.addEventListener('click', () => {
    const img = getLastImage();
    if (img) {
        img.width = img.width + 50;
    }
});

//Зменшити зображення
btnZoomOut.addEventListener('click', () => {
    const img = getLastImage();
    if (img && img.width > 100) {
        img.width = img.width - 50;
    }
});

//Видалити зображення
btnDelete.addEventListener('click', () => {
    const img = getLastImage();
    if (img) {
        img.parentElement.remove();
    }
});