import React from 'react';

export const Content = () => {

  const productos = [
    {
      id: 1,
      nombre: "Laptop HP Pavilion 15",
      precio: 3200,
      img: `${import.meta.env.BASE_URL}img/laptop-hp.jpg`,
    },
    {
      id: 2,
      nombre: "iPhone 15 Pro 256GB",
      precio: 5200,
      img: `${import.meta.env.BASE_URL}img/iphone15.jpg`,
    },
    {
      id: 3,
      nombre: "Samsung Galaxy Tab S9",
      precio: 2800,
      img: `${import.meta.env.BASE_URL}img/tablet-samsung.jpg`,
    },
    {
      id: 4,
      nombre: "Monitor LG UltraWide 27”",
      precio: 1500,
      img: `${import.meta.env.BASE_URL}img/monitor-lg.jpg`,
    },
    {
      id: 5,
      nombre: "Audífonos Sony WH-1000XM5",
      precio: 1300,
      img: `${import.meta.env.BASE_URL}img/sony-headphones.jpg`,
    },
    {
      id: 6,
      nombre: "Teclado Mecánico Redragon RGB",
      precio: 350,
      img: `${import.meta.env.BASE_URL}img/teclado-redragon.jpg`,
    },
  ];

  return (
    <div className="container text-white">
      <h2>Productos</h2>
      <div className="row">
        {productos.map((p) => (
          <div className="col-md-4" key={p.id}>
            <div className="card mb-3 bg-dark text-white">
              <img src={p.img} className="card-img-top" alt={p.nombre} />
              <div className="card-body">
                <h5>{p.nombre}</h5>
                <p>${p.precio}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};