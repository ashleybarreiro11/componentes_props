import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from "./components/Card"

function App() {
  const products = [
    {
      id: 1,
      name: "Audífonos inalámbricos",
      price: "159.900",
      description: "Sonido claro, batería de 20h y estuche de carga.",
      image:
        "https://images.pexels.com/photos/6023144/pexels-photo-6023144.jpeg",
    },
    {
      id: 2,
      name: "Botella térmica",
      price: "69.900",
      description: "Mantiene frío/caliente por horas. Ideal para el día a día.",
      image:
        "https://images.pexels.com/photos/13832531/pexels-photo-13832531.jpeg",
    },
    {
      id: 3,
      name: "Teclado mecánico",
      price: "249.900",
      description: "Switches suaves, retroiluminación y diseño compacto.",
      image:
        "https://images.pexels.com/photos/32313566/pexels-photo-32313566.jpeg",
    },
  ];

  return (
    <main className="app">
      <h1 className="app-title">Productos</h1>

      <section className="grid">
        {products.map((product) => (
          <Card
            key={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
            image={product.image}
          />
        ))}
      </section>
    </main>
  );
};

export default App;
