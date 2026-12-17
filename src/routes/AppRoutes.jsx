import { Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";
import Products from "../pages/Products";
import ProductsDetails from "../pages/ProductDetails/ProductDetails";
import Channels from "../pages/Channels";
import Movements from "../pages/Movements";
import NotFound from "../pages/NotFound/NotFound";
import MainLayout from "../layouts/MainLayout";

function AppRoutes (){
    return (
       <Routes>

       <Route element={<MainLayout/>}>
            <Route path="/" element ={<Dashboard />}/>
            <Route path="/products" element ={<Products/>}/>
            <Route path="/products/:id" element={<ProductsDetails/>}/>
            <Route path="/channels" element={<Channels/>}/>
            <Route path="/movements" element={<Movements/>}/>
        </Route>
    
            <Route path="*" element={<NotFound/>}/>
       </Routes>
    )
}

export default AppRoutes