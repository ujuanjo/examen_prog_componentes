import React, { Component } from "react";
import SimpleReactValidator from "simple-react-validator";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../../firebaseConfig";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";


class Formulario extends Component {
    constructor(props) {
        super(props);
        this.state = {
            nombre: "",
            fechaNacimiento: "",
            email: "",
            telefono: "",
            password: "",
            repetirPassword: "",
            exito: false
        };


        // validaciones
        this.validator = new SimpleReactValidator({
            messages: {
                required: "Este campo es obligatorio",
                email: "Ingresa un correo electrónico válido",
                min: "Debe tener al menos :min caracteres."
            },
            // reglas específicas
            validators: {
                // regla teléfono
                telefono: {
                    message: "Ingresa un número de teléfono válido (ej. +56912345678)",
                    rule: (val) => /^(\+?56)?\s?9\s?[0-9]{8}$/.test(val)
                },
                // reglas para la contraseña
                passwordSegura: {
                    message: "Debe tener al menos 8 caracteres, una mayúscula y un símbolo (ej. !@#$%).",
                    rule: (val) =>
                        /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/.test(val),
                },
                // regla para que las contraseñas coincidan
                coincidirPass: {
                    message: "Las contraseñas no coinciden.",
                    rule: (val) => val === this.state.password,
                    required: true,
                },
            },
        });
    }

    handleChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
            exito: false,
            error: ""
        });
    };

    handleSubmit = async (e) => {
        e.preventDefault();

        if (!this.validator.allValid()) {
            this.validator.showMessages();
            this.forceUpdate();
            return;
        }

        const { nombre, fechaNacimiento, email, telefono, password } =
            this.state;

        try {
            // 1. Auth recibe el correo y la contraseña
            const cred = await createUserWithEmailAndPassword(auth, email, password);

            // 2. Firestore recibe solo el perfil (sin contraseñas)
            await addDoc(collection(db, "usuarios"), {
                uid: cred.user.uid,
                nombre,
                fechaNacimiento,
                email,
                telefono,
            });
            await signOut(auth);

            // 3. limpiar el formulario
            this.validator.hideMessages();
            this.setState({
                nombre: "",
                fechaNacimiento: "",
                email: "",
                telefono: "",
                password: "",
                repetirPassword: "",
                exito: true,
                error: "",
            });
        } catch (err) {
            console.error("ERROR REGISTRO:", err);
            this.setState({
                exito: false,
                error: ERRORES_AUTH[err.code] || "No se pudo completar el registro.",
            });
        }
    };


    render() {

        return (

            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-0">Ingrese sus datos</h4>
                        </div>

                        <div className="card-body">
                            {this.state.exito && (
                                <div className="alert alert-success" role="alert">
                                    Usuario creado correctamente, ahora puede loguear con su cuenta.
                                </div>
                            )}

                            {this.state.error && (
                                <div className="alert alert-danger" role="alert">
                                    {this.state.error}
                                </div>
                            )}

                            <form onSubmit={this.handleSubmit}>


                                <div className="mb-3">
                                    <label className="form-label">Nombre y Apellidos:</label>
                                    <input
                                        type="text" name="nombre" className="form-control" placeholder="Ingrese nombre"
                                        value={this.state.nombre} onChange={this.handleChange} />
                                    <div className="text-danger small mt-1">
                                        {this.validator.message("nombre", this.state.nombre, "required|min:10")}
                                    </div>
                                </div>


                                <div className="mb-3">
                                    <label className="form-label">Fecha de Nacimiento:</label>
                                    <input
                                        type="date" name="fechaNacimiento" className="form-control"
                                        value={this.state.fechaNacimiento} onChange={this.handleChange} />
                                    <div className="text-danger small mt-1">
                                        {this.validator.message("fechaNacimiento", this.state.fechaNacimiento, "required")}</div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Correo electrónico:</label>
                                    <input
                                        type="email" name="email" className="form-control" placeholder="ejemplo: nombre@correo.com"
                                        value={this.state.email} onChange={this.handleChange} />
                                    <div className="text-danger small mt-1">
                                        {this.validator.message("email", this.state.email, "required|email")}</div>
                                </div>


                                <div className="mb-3">
                                    <label className="form-label">Teléfono Celular:</label>
                                    <input
                                        type="tel" name="telefono" className="form-control" placeholder="ejemplo: 912345678"
                                        value={this.state.telefono} onChange={this.handleChange} />
                                    <div className="text-danger small mt-1">
                                        {this.validator.message("telefono", this.state.telefono, "required|telefono")}</div>
                                </div>


                                <div className="mb-3">
                                    <label className="form-label">Escribe tu Contraseña:</label>
                                    <input
                                        type="password" name="password" className="form-control" placeholder="Escribe una contraseña"
                                        value={this.state.password} onChange={this.handleChange} />
                                    <div className="text-danger small mt-1">
                                        {this.validator.message("password", this.state.password, "required|passwordSegura")}</div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Repite tu Contraseña:</label>
                                    <input
                                        type="password" name="repetirPassword" className="form-control" placeholder="Repite tu contraseña"
                                        value={this.state.repetirPassword} onChange={this.handleChange} />
                                    <div className="text-danger small mt-1">
                                        {this.validator.message("repetirPassword", this.state.repetirPassword, "required|coincidirPass")}</div>
                                </div>


                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary">
                                        Registrarse
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Formulario;
