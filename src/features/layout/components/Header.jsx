import React, { useState } from 'react'
import { NavLink } from "react-router-dom";

export const Header = () => {

  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Overlay oscuro */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.4)",
            zIndex: 1040
          }}
        />
      )}

      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: open ? "0" : "-250px",
          width: "250px",
          height: "100vh",
          background: "linear-gradient(180deg, #0f2027, #203a43, #2c5364)",
          transition: "0.4s",
          zIndex: 1050,
          padding: "20px",
          boxShadow: "5px 0 25px rgba(0,255,255,0.3)"
        }}
      >
        <button
          className="btn btn-sm btn-outline-info mb-4"
          onClick={() => setOpen(false)}
        >
          Cerrar
        </button>

        <NavLink 
          to="/" 
          className="d-block text-white mb-3 text-decoration-none"
          onClick={() => setOpen(false)}
        >
          Inicio
        </NavLink>

        <NavLink 
          to="/props" 
          className="d-block text-white mb-3 text-decoration-none"
          onClick={() => setOpen(false)}
        >
          Props
        </NavLink>

        <NavLink 
          to="/productos" 
          className="d-block text-white mb-3 text-decoration-none"
          onClick={() => setOpen(false)}
        >
          Productos
        </NavLink>
      </div>

      {/* Header */}
      <header
        className="py-4 text-white mb-4 sticky-top"
        style={{
          background: "linear-gradient(135deg, #141e30, #243b55)",
          boxShadow: "0 5px 20px rgba(0,0,0,.4)"
        }}
      >
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">

            {/* Botón menú */}
            <button
              className="btn btn-outline-info"
              onClick={() => setOpen(!open)}
            >
              <i className="bi bi-list fs-4"></i>
            </button>

            {/* Logo + Nombre */}
            <div className="d-flex align-items-center gap-2">
              <img
                src="/img/logo.png"
                alt="Logo"
                width="40"
                height="40"
                className="rounded-circle"
              />
              <h1 className="fw-bold fs-4 mb-0 text-info">TechStore</h1>
            </div>

            {/* Buscador */}
            <form className="w-50" role="search">
              <div className="input-group">
                <span className="input-group-text bg-dark text-info border-info">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="search"
                  className="form-control bg-dark text-white border-info"
                  placeholder="Buscar tecnología..."
                />

                <button type="submit" className="btn btn-info">
                  Buscar
                </button>

                {/* Carrito */}
                <button
                  className="btn btn-info position-relative ms-2 d-flex align-items-center justify-content-center"
                  style={{ width: '44px', height: '44px', padding: 0 }}
                >
                  <i className="bi bi-cart3 fs-4"></i>

                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    0
                  </span>
                </button>

              </div>
            </form>

          </div>
        </div>
      </header>
    </>
  )
}