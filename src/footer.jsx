import footercss from "./css/footer.module.css"
import Left from "./left.jsx";
let Footer=()=>{
    return(<>
    <div className={footercss.footer}>
        <Left/>
    {/* <Right/> */}
    </div>
    </>)
}

export default Footer;