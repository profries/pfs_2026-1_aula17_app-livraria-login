import { api } from "./Api";

const URI = "/livros";

async function listar() {
    const response = await api.get(URI);
    return response.data;
}

async function inserir(livro: any){
    const response = await api.post(URI, livro);
    return response.data;
}

async function buscarPorId(id?: number) {
    if(id) {
        const response = await api.get(URI+"/"+id);
        return response.data;
    }
    else {
        throw "id não encontrado!";
    }
}

async function atualizar(id?:number, livro?: any) {
    if(id && livro){
        const response = await api.put(URI+"/"+id, livro)
        return response.data;
    }
    else {
        throw "Erro: id ou livro não encontrados";
    }
}

export default {
    listar, inserir, buscarPorId, atualizar
}