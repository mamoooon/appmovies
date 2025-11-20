import { Link } from "react-router-dom"

const NavStudent=()=>{
    return(
        <div>
            <ul>
                <Link to='/'><li>Home</li></Link>
                <Link to='/zakaria'><li>Students</li></Link>
                <Link to="/Contact"><li>Contact</li></Link>
            </ul>
        </div>
    )
}

export default NavStudent