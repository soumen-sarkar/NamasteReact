import { useState } from "react";
import { Link } from "react-router";

const Header = () => {
   const [loginText, setloginText] = useState("Login");

    return <nav className="navbar navbar-expand-lg" id="nav">
         <div className="container">
            <Link className="navbar-brand" to="/">
               <div className="blogo">
                  <div className="bico"><i className="fas fa-utensils"></i></div>
                  <div>
                     <div className="bname">Sar<span>ab</span></div>
                     <div className="bsub">Fast Food & Restaurant</div>
                  </div>
               </div>
            </Link>
            <ul className="navbar-nav flex-row">
                  <li className="nav-item"><Link className="nav-link active" to="/">Home</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/category">Category</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
               </ul>
            <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu"
            onClick={()=>{
               loginText === 'Login' ? setloginText('Logout') : setloginText('Login');
            }}>
            {loginText}
            </button>
         </div>
      </nav>
};

export default Header;