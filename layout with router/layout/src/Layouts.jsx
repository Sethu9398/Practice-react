import { Outlet } from "react-router"
import Navbar from "./Component/Navbar"
import Footer from "./Component/Footer"

const Layouts = () => {
    return (
        <div>
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Layouts