import React from "react";
import {Link} from 'react-router-dom';
function Navigation(){
    return(
        <nav>
            <div>
                <h1>My Web</h1>
            </div>
            <ul>
                <li><Link to="/">Home</link> </li>
                <li><link to="/about">About</link> </li>
                <li><link to="/contact">Contact</link> </li>
            </ul>
        </nav>
    );
}
export default Navigation;