import { Component } from "react";
import SimpleReactValidator from "simple-react-validator";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, } from "firebase/auth";
import { auth } from "../../firebaseConfig";

class Login extends Component {
    constructor(props) {
        super(props);
        this.state = {
            email: "",
            password: "",
            error: "",
            user: null,
            cargando: true,
        };
        this.validator = new SimpleReactValidator();
    }
    //reviso si ya hay sesión iniciada
    componentDidMount() {
        this.cancelarEscucha = onAuthStateChanged(auth, (user) => {
            this.setState({ user, cargando: false });
        });
    }
    //si salgo del comp dejo de escuchar
    componentWillUnmount() {
        this.cancelarEscucha();
    }
    //captura de datos formulario
    handleChange = (e) => {
        this.setState({ [e.target.name]: e.target.value, error: "" });
    };
    //verifico si campos cumplen validaciones, si pasan envío credenciales a firebase auth si no arroja error
    handleSubmit = async (e) => {
        e.preventDefault();

        if (!this.validator.allValid()) {
            this.validator.showMessages();
            this.forceUpdate();
            return;
        }

        try {
            await signInWithEmailAndPassword(
                auth,
                this.state.email,
                this.state.password
            );
            // no hace falta guardar el usuario: onAuthStateChanged lo hace solo
            this.validator.hideMessages();
            this.setState({ email: "", password: "", error: "" });
        } catch (e) {
            console.error("ERROR LOGIN:", e);
            this.setState({
                error: `Correo o contraseña incorrectos (${e.code}).`,
            });
        }
    };
    //cierro sesión
    handleSalir = async () => {
        await signOut(auth);

    };

    render() {
        //  CARGANDO SESIÓN
        if (this.state.cargando) return null;

        // SESIÓN ABIERTA
        if (this.state.user) {
            return (
                <div className="container py-4">
                    <div className="alert alert-success">
                        Sesión iniciada como {this.state.user.email}
                    </div>
                    <button className="btn btn-outline-danger" onClick={this.handleSalir}>
                        Cerrar sesión
                    </button>
                </div>
            );
        }


        return (
            <form onSubmit={this.handleSubmit} className="container py-4">
                <h2>Iniciar sesión</h2>

                <input
                    type="email" className="form-control mb-1" name="email" placeholder="Correo"
                    value={this.state.email} onChange={this.handleChange} />
                {this.validator.message("email", this.state.email, "required|email")}

                <input
                    type="password" className="form-control mb-1 mt-3" name="password" placeholder="Contraseña"
                    value={this.state.password} onChange={this.handleChange} />
                {this.validator.message("password", this.state.password, "required")}

                {this.state.error && (
                    <div className="alert alert-danger mt-3">{this.state.error}</div>
                )}

                <button className="btn btn-primary mt-3" type="submit">
                    Ingresar
                </button>
            </form>
        );
    }
}

export default Login;