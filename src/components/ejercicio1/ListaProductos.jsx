import { Component } from "react";
import Producto from "./Producto";

// Como usamos this.setState, ListaProductos es un componente de clase
class ListaProductos extends Component {

    constructor(props) {
        super(props);
        this.state = {
            productos: [
                { id: 1, nombre: "Tarjeta Grafica", precio: 130000, stock: 13 },
                { id: 2, nombre: "Disco Duro SSD", precio: 72000, stock: 39 },
                { id: 3, nombre: "Tarjeta RAM", precio: 300000, stock: 22 },
                { id: 4, nombre: "Disco Duro Externo", precio: 85000, stock: 18 },
                { id: 5, nombre: "Gabinete", precio: 35000, stock: 24 },
            ],
            carroCompras: [],
        };
    }

    //función para agregar al carro
    agregarAlCarro = (producto) => {

        const { productos, carroCompras } = this.state;

        //restamos stokc y cambiamos estado de la lista de productos
        const nuevosProductos = productos.map((p) =>
            p.id === producto.id ? { ...p, stock: p.stock - 1 } : p
        );

        const enCarro = carroCompras.find((c) => c.id === producto.id);
        const nuevoCarro = enCarro ? carroCompras.map((c) =>
            c.id === producto.id ? { ...c, cantidad: c.cantidad + 1 } : c
        )
            : [...carroCompras, { ...producto, cantidad: 1 }];

        this.setState({ productos: nuevosProductos, carroCompras: nuevoCarro });
    };
    //función para eliminar un producto del carro
    eliminarDelCarro = (id) => {
        const { productos, carroCompras } = this.state;

        //suma stock a la lista original
        const nuevosProductos = productos.map((p) =>
            p.id === id ? { ...p, stock: p.stock + 1 } : p
        );

        //con esto bajamos la cantidad de 1 en 1, y si no hay producto en carro desaparece de la lista
        const nuevoCarro = carroCompras
            .map((c) => (c.id === id ? { ...c, cantidad: c.cantidad - 1 } : c))
            .filter((c) => c.cantidad > 0);

        this.setState({ productos: nuevosProductos, carroCompras: nuevoCarro });
    };

    render() {
        //calculamos valor total carrito de compras
        const total = this.state.carroCompras.reduce(
            (suma, c) => suma + c.precio * c.cantidad, 0
        );

        return (
            <div className="container py-4">
                <div className="row">
                    <div className="col-md-7">
                        <h2 className="mb3">Lista Productos:</h2>
                        {this.state.productos.map((p) => (
                            <Producto key={p.id} producto={p} onAgregar={this.agregarAlCarro} />
                        ))}
                    </div>

                    <div className="col-md-5">
                        <h2 className="mb3">Carro de Compras:</h2>
                        {this.state.carroCompras.length === 0 && (
                            <p className="text-muted">No hay ítems en el carro de compras</p>
                        )
                        }
                        <ul className="list-group mb-3">
                            {this.state.carroCompras.map((c) => (
                                <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
                                    <span> {c.nombre} x{c.cantidad}</span>
                                    <span> ${(c.precio * c.cantidad).toLocaleString("es-CL")}
                                        <button className="btn btn-sm btn-outline-danger ms-3" onClick={(e) => {
                                            e.preventDefault(); this.eliminarDelCarro(c.id);
                                        }} > Quitar 1
                                        </button>
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <ul>
                            <h4>Total: ${total.toLocaleString("es-CL")}</h4>
                        </ul>
                    </div>
                </div>
            </div>
        );
    };
}

export default ListaProductos;