
import Navbar from './components/navbar/navbar';
import {BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from './pages/homeShop';
import ShopCategory from './pages/shopCategory';
import Product from './pages/product';
import Cart from './pages/cart';
import Loginsignup from './pages/loginsignup';
import Footer from './components/footer/footer';
import men_banner from './components/images/banner_mens.png'
import women_banner from './components/images/banner_women.png'
import kids_banner from './components/images/banner_kids.png'

function App() {
  return (
    // remember this div is our body, while the components are the sections in the body
    <div> 
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path= '/' element={<Shop/>}/>
          <Route path= '/mens' element={<ShopCategory banner= {men_banner} category = "men"/>}/>
          <Route path= '/womens' element={<ShopCategory banner= {women_banner} category = "women"/>}/>
          <Route path= '/kids' element={<ShopCategory banner= {kids_banner} category = "kid"/>}/>
          <Route path='/product' element={<Product/>}>
          <Route path=':productId' element= {<Product/>} />
          </Route>
          <Route path='/cart' element= {<Cart/>}/>
          <Route path='/login' element= {<Loginsignup/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
