import { Route, Routes } from "react-router";
import App from "../App";
import Home from "../components/Home";
import ListCardLivros from "../components/ListCardLivros";
import FormLivros from "../components/FormLivros";
import Login from "../components/Login";
import FormEditLivros from "../components/FormEditLivros";
import PrivateRoute from "./PrivateRoute";
import { AuthProvider } from "../contexts/AuthContext";

export default function LivrariaRoutes() {
    return (
        <AuthProvider>
        <Routes>
            <Route path="/" element={<App />}>
                <Route index element={<Home></Home>} />
                <Route path="/livros" element={<ListCardLivros />} />
                <Route element={<PrivateRoute />} >
                    <Route path="/novo" element={ <FormLivros /> } />
                    <Route path='/edit/:id' element={<FormEditLivros />}></Route>
                </Route>
            </Route>
            <Route path="/login" element={ <Login></Login>} />
        </Routes>
        </AuthProvider>
    )
}