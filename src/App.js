import Navbar from "./components/navbar";
import Searchbar from "./components/searchbar";
import Product from "./components/product";
import About from "./components/about";
import Footer from "./components/footer";

function App() {
    return (
        <>
            <Navbar></Navbar>
            <Searchbar></Searchbar>
            <Product></Product>
            <About></About>
            <Footer></Footer>
        </>
    )
}

export default App