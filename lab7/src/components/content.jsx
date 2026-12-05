import { Component } from 'react';

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isFirstActive: false,
      isSecondActive: false,
    };
  }

  toggleFirst = () => {
    this.setState((prevState) => ({
      isFirstActive: !prevState.isFirstActive,
    }));
  };

  toggleSecond = () => {
    this.setState((prevState) => ({
      isSecondActive: !prevState.isSecondActive,
    }));
  };

  render() {
    const { isFirstActive, isSecondActive } = this.state;

    return (
      <section>
        <p>Дата та місце народження: 13 лютого 2007 року, м. Київ.</p>
        <p>
          Освіта: Середня загальноосвітня школа (впишіть свою школу); НТУУ «КПІ ім. Ігоря Сікорського», ФІОТ, група ІС-43.
        </p>

        <h3>Хобі:</h3>
        <ul>
          <li>Комп&apos;ютерні ігри (стратегії та автосимулятори)</li>
          <li>Автомобілі та їх обслуговування</li>
          <li>Програмування та веб-розробка</li>
          <li
            id="el-8"
            className={`clickable ${isFirstActive ? 'active-first' : ''}`}
            onClick={this.toggleFirst}
          >
            Перегляд аніме
          </li>
        </ul>

        <h3
          className={`el-9 clickable ${isSecondActive ? 'active-second' : ''}`}
          onClick={this.toggleSecond}
        >
          Улюблені фільми / серіали:
        </h3>
        <ol>
          <li>«Твоя квітнева брехня» (2014)</li>
          <li>"Аве Марія" (2026)</li>
          <li>«Інтерстеллар» (2014)</li>
        </ol>

        <h3>Улюблене місто:</h3>
        <p>
          Можна впевнено сказати що це Київ, бо в ньому було отримане безліч емоцій і кожна вулиця знайома серцю, забагато речей що тримає за саме серце
        </p>
      </section>
    );
  }
}

export default Content;