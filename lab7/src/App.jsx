import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';
import './App.css';

const goodsList = [
  { id: 1, name: 'Яблуко', price: 35, image: './goods/apple.jpg' },
  { id: 2, name: 'Груша', price: 55, image: './goods/pear.jpg' },
  { id: 3, name: 'Грейпфрут', price: 95, image: './goods/grapefruit.jpg' },
  { id: 4, name: 'Персик', price: 80, image: './goods/peach.jpg' },
  { id: 5, name: 'Банан', price: 65, image: './goods/banana.jpg' },
  { id: 6, name: 'Лимон', price: 70, image: './goods/lemon.jpg' },
];

function App() {
  return (
    <div className="app-wrapper">
      <h1>Лабораторна робота №7 — React</h1>

      <div className="task-block">
        <Header />
        <Content />
        <Image />
      </div>

      <hr className="divider" />

      <section className="gallery-section">
        <h2>Завдання 2. Галерея товарів</h2>
        <div className="goods-grid">
          {goodsList.map((item) => (
            <GoodsCard
              key={item.id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;