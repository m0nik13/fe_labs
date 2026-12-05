import { useState } from 'react';

function Image() {
  const [images, setImages] = useState([{ id: 1, width: 600 }]);

  const handleAdd = () => {
    setImages((prev) => [...prev, { id: Date.now(), width: 600 }]);
  };

  const handleZoomIn = () => {
    setImages((prev) => {
      if (prev.length === 0) return prev;
      return prev.map((img, index) =>
        index === prev.length - 1 ? { ...img, width: img.width + 50 } : img
      );
    });
  };

  const handleZoomOut = () => {
    setImages((prev) => {
      if (prev.length === 0) return prev;
      return prev.map((img, index) =>
        index === prev.length - 1 && img.width > 100
          ? { ...img, width: img.width - 50 }
          : img
      );
    });
  };

  const handleDelete = () => {
    setImages((prev) => prev.slice(0, -1));
  };

  return (
    <section>
      <div className="image-container">
        {images.map((img) => (
          <a
            key={img.id}
            href="https://kyivcity.gov.ua/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="./kyiv.jpg"
              alt="Панорама міста Київ"
              style={{ width: `${img.width}px` }}
            />
          </a>
        ))}
      </div>

      <div className="controls">
        <button type="button" onClick={handleAdd}>Додати</button>
        <button type="button" onClick={handleZoomIn}>Збільшити</button>
        <button type="button" onClick={handleZoomOut}>Зменшити</button>
        <button type="button" onClick={handleDelete}>Видалити</button>
      </div>
    </section>
  );
}

export default Image;