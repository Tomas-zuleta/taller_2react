# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



Descripción

TechStore es una aplicación web desarrollada en React que simula una tienda virtual de productos tecnológicos.
Permite visualizar productos destacados, consultar precios, agregar productos al carrito y gestionar información de pago digital.

La aplicación está diseñada con un enfoque moderno, utilizando estilos oscuros y una interfaz tipo e-commerce profesional.

Características Principales

Visualización de productos tecnológicos (laptops, celulares, monitores, accesorios).

Sistema de tarjetas (cards) dinámicas generadas mediante .map().

Botones de edición y eliminación de productos.

Carrito de compras con contador.

Formulario de compra con datos personales y pago digital.

Menú lateral desplegable (Sidebar).

Diseño responsivo utilizando Bootstrap.

Estilo futurista con gradientes y sombras tipo glow.

Interfaz Gráfica

La interfaz gráfica está compuesta por:

Header

Logo de TechStore.

Barra de búsqueda.

Botón de carrito con contador.

Menú lateral desplegable.

Sección Principal

Productos destacados en formato grid.

Cards con:

Imagen

Nombre

Precio

Botón Editar

Botón Eliminar

Panel lateral derecho

Formulario para agregar producto al carrito.

Campos:

Nombre

Correo electrónico

Dirección

Número de tarjeta

Fecha de expiración

CVV

Footer

Información del proyecto.

Nombre del autor.

Año actual dinámico.

Arquitectura del Proyecto

El proyecto está organizado bajo una estructura modular basada en componentes de React.

Estructura Principal:
src/
│
├── components/
│   ├── Header.jsx
│   ├── Content.jsx
│   ├── Footer.jsx
│   ├── Props.jsx
│
├── App.jsx
├── main.jsx
Tecnologías utilizadas:

React JS

React Router DOM

Bootstrap 5

JavaScript (ES6)

CSS personalizado

 Principios aplicados:

Componentización

Reutilización de componentes

Props

Estado con useState

Renderizado dinámico con map()

 Datos Importantes del Autor

 Nombre: Tomas Zuleta

 Proyecto: TechStore

 Tecnología utilizada: React + Bootstrap

 Año: 2026

 Objetivo del proyecto: Simular una tienda virtual de tecnología aplicando conceptos de React, componentes, props y diseño moderno.