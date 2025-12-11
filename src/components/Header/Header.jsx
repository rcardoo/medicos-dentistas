import { BiSolidHeartSquare } from "react-icons/bi";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import "./style.scss"

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
    
      <div className="header-logo">
        <BiSolidHeartSquare size={32} color="#00745A" />
        <p>Médicos & Dentistas</p>
      </div>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        {open ? <FaTimes size={30}/> : <FaBars size={30}/>}
      </button>
      
      <nav className={`header-nav ${open ? "open" : ""}`}>
        <ul>
          <li className="link-home"><Link to={"/"} onClick={() => setOpen(false)}>Home</Link></li>
          <li className="link-cadastro"><Link to={"/cadastro"} onClick={() => setOpen(false)}>Cadastro</Link></li>
        </ul>
      </nav>
    
    </header>
  )
}

export default Header;
