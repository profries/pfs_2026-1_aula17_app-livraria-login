import axios from "axios";

const URI = "http://localhost:3000/usuarios";

//No caso de API, trocar por POST
async function realizarLogin(email: string, senha: string) {
    try {
        const response = await axios.get(`${URI}?email=${email}&senha=${senha}`);
        const usuarios = response.data;    
        if(usuarios && usuarios.length > 0) {
            console.log(usuarios[0]);
            localStorage.setItem("token", usuarios[0].token);
            return usuarios[0];
        }
        else {
            throw "Usuario ou senha inválidos"
        }
    }
    catch(err) {
        console.log("Erro",err);
        throw "Usuario ou senha inválidos";
    }
}

function verificarToken() {
    const token = localStorage.getItem("token");
    return token ? true : false;
}

function realizarLogout() {
    localStorage.removeItem("token");
}

export default {
    realizarLogin,
    verificarToken,
    realizarLogout
}