import { createContext, useState, type ReactNode } from "react";
import AuthService from "../service/AuthService";

interface AuthProviderProps {
    children: ReactNode;
}

interface Usuario {
    id: string;
    nome: string;
    email: string;
}

interface AuthContextData {
    usuario?: Usuario;
    login: (email: string, senha: string) => Promise<void>;
    logout: () => void;
}

export const AuthContext = createContext({} as AuthContextData);

export function AuthProvider ({children}: AuthProviderProps) {
    const [usuario, setUsuario] = useState(() => {
        const storedUsuario = localStorage.getItem("usuario");
        const storedToken = localStorage.getItem("token");
        if(storedUsuario && storedToken) {
            return JSON.parse(storedUsuario);
        }        
        return "";
    });

    const login = async(email: string, senha: string) => {
        const usuario = await AuthService.realizarLogin(email, senha);
        localStorage.setItem("token", usuario.token);
        localStorage.setItem("usuario", usuario);
        setUsuario(usuario);
    };

    const logout = () => {
        localStorage.removeItem("nomeUsuario");
        localStorage.removeItem("token");
        setUsuario(undefined);
    };

    return (
        <AuthContext.Provider value={{usuario, login, logout}} >
            {children}
        </AuthContext.Provider>
    );
}