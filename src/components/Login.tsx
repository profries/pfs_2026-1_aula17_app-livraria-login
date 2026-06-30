import { useState, type FormEvent } from "react";
import AuthService from "../service/AuthService";
import { useNavigate } from "react-router";

export default function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();


    function realizarLogin(evento: FormEvent<HTMLFormElement>){
        evento.preventDefault();
        AuthService.realizarLogin(email, senha).then((usuario) => {
            console.log(usuario.email+" logado com sucesso!");
            navigate("/livros");
        }).catch(erro => {
            alert(erro);
        })
    }

    return (
        <div className="w3-container w3-padding-64 w3-light-grey">
            <div className="w3-content w3-card-4 w3-white w3-round-large">
                <div className="w3-container w3-theme w3-padding w3-round-top">
                    <h2>Faça seu Login</h2>
                </div>

                <form className="w3-container w3-padding-24" onSubmit={realizarLogin}>
                    <div className="w3-section">
                        <label><b>Email:</b></label>
                        <input className="w3-input w3-border w3-round"
                            type="text" name="email" 
                            value={email} onChange={(e) => setEmail(e.target.value)}
                            placeholder="email@mail.com" required />
                    </div>
                    <div className="w3-section">
                        <label><b>Senha:</b></label>
                        <input className="w3-input w3-border w3-round"
                            type="password" name="senha" 
                            value={senha} onChange={(e) => setSenha(e.target.value)}
                        />
                    </div>
                    <input className="w3-button w3-theme w3-black w3-round w3-large"
                        type="submit" value="Login" /> 
                </form>
            </div>
        </div>
    )
}
