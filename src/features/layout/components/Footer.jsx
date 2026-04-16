import React from 'react'

export const Footer = () => {
  return (
    <footer
      className="mt-0 py-3"
      style={{
        background: "linear-gradient(135deg, #0f0f0f, #1a1a2e, #00f5ff)",
        boxShadow: "0 -8px 25px rgba(0, 245, 255, 0.4)",
        borderTop: "1px solid rgba(0, 245, 255, 0.5)",
        marginTop: 'auto'
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-auto text-center">
            <span className="text-light small">
              © {new Date().getFullYear()} TechStore — Productos de Tecnología | Creado por Tomas Zuleta
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}