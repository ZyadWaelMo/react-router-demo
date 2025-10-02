import { Link, useNavigate } from "react-router-dom"
import classes from "./styles/Home.module.css"

export default function Home(){
    const navigate = useNavigate()
    function navigation(){
        navigate('/products')
    }

    return (
        <>
        <h2>Home Page</h2>
        <p>Go to <Link to="/products" className={classes.plainLinks}>Products Page</Link> </p>
        <button onClick={navigation}>Navigate to Products Page</button>
        </>
    )
}