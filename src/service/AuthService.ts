import { api } from "./Api";

const URI = "/usuarios";

//No caso de API, trocar por POST
async function realizarLogin(email: string, senha: string) {
    try {
        const response = await api.get(`${URI}?email=${email}&senha=${senha}`);
        const usuarios = response.data;    
        if(usuarios && usuarios.length > 0) {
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


export default {
    realizarLogin,
}