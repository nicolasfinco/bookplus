import Header from "./components/Header/Header.jsx";
import Banner from "./components/Banner/Banner.jsx";
import Cards from "./components/Cards/Cards.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Catalogo from "./components/Catalodo/Catalogo.jsx";


export default function App () {
    return (
        <>
            <Header titulo={"BOOK PLUS"} tema={"dark"} />

            <Banner />
            <Catalogo />
            <Footer />


        </>
    )
}
