import Nav from "./nav.jsx";
import Logo from "./logo.jsx";
import headercss from "./css/header.module.css"
let Header=()=>{
    return(<>
    <div className={headercss.header}>
         <Logo/>
         <Nav/>
    </div>

    </>)
}
export default Header;