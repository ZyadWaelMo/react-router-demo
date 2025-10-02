import { NavLink } from "react-router-dom"
import classes from "./styles/MainNavigation.module.css"



export default function MainNavigation() {
    return (
        <ul>
            <NavLink to="/"
            
                className={({ isActive }) => `${classes.plainLinks} ${isActive ? classes.active : ''}`}>Home</NavLink>
            <NavLink to={"/products"} className={({ isActive }) => `${classes.plainLinks} ${isActive ? classes.active : ''}`}>Products</NavLink>


        </ul>
    )
}





