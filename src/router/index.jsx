import {createBrowserRouter} from "react-router-dom";
import Home from "../page/Home";
import App from "../App";
import About from "../page/About";
import ContactForm from "../page/ContactForm";
const router = createBrowserRouter([
{
         path : "/",
         element : <App/>,
         children:[
             {
                path:"",
                element:<Home/>
             },
             {
                path:"/ve-chung-toi",
                element:<About/>
             },
             {
                path:"lien-he",
                element:<ContactForm/>
             }
         ]}


])
export default router