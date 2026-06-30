import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

export default function BotaoLoginLogout({className}){
    const { usuario, logout } = useAuth();
    const navigate = useNavigate();
    
    //Funcao que verifica se o usuario esta logado (tem usuario)
    const estaLogado = () => (usuario) ?true :false ;
    
    const realizarAcao = () => {
        console.log("Logado:", estaLogado);
        if(estaLogado()){
            logout();
            navigate("/");
        }
        else {
            navigate("/login")
        }
    }

    return (
        <button className={className + ' w3-button '} onClick={realizarAcao}>
            {estaLogado() ?"Sair" : "Entrar"}    
        </button>
    )

}