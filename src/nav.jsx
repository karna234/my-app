import navcss from "./css/nav.module.css"
let Nav=()=>{
    return(<>
        {/* <Routers>

            <Route>
                <Link To="/">Home</Link>
                <Link To="#about">AboutUs</Link>
                <Link To="#">contact</Link>
            </Route>
        </Routers> */}
       <nav className={navcss.nav}>
        <a href="">Home</a>
        <a href="">Location</a>
        <a href="">AboutUs</a>
        <a href="">Contact</a>
       </nav>
       <div className="navcss.login"><button>Login</button></div>
    </>)
}

export default Nav;