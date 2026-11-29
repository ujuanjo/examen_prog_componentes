

function Producto({ producto, onAgregar }) {
    const handleClick = (e) => {
        e.preventDefault();
        onAgregar(producto);
    };

    return (
        <div className="card mb-3 text-start">
            <div className="card-body d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                    <img
                        src={`${import.meta.env.BASE_URL}img/${producto.id}.webp`}
                        alt={producto.nombre}
                        className="me-3 rounded"
                        style={{ width: "80px", height: "80px", objectFit: "cover" }}
                    />
                    <div>
                        <h5 className="card-title mb-1">{producto.nombre}</h5>
                        <p className="card-text mb-1">
                            ${producto.precio.toLocaleString("es-CL")}
                        </p>
                        <span
                            className={`badge ${producto.stock === 0 ? "bg-danger" : "bg-secondary"}`}
                        >
                            Stock: {producto.stock}
                        </span>
                    </div>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleClick}
                    disabled={producto.stock === 0}
                >
                    Agregar
                </button>
            </div>
        </div>
    );
}


export default Producto;