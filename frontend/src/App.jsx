import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Register from './components/Pages/User/register';
import Login from './components/Pages/User/login';
import Home from './components/Pages/User/home';
import About from './components/Pages/User/about';
import Contact from './components/Pages/User/contact';
import Products from './components/Pages/User/product';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Profile from './components/Pages/User/profile';
import UserLayout from './components/userLayout';
import AdminDashboard from './components/Pages/Admin/adminHome';
import AddProduct from './components/Pages/Admin/addProduct';
import ViewProducts from './components/Pages/Admin/viewProduct';
import EditProduct from './components/Pages/Admin/editProduct';
import ProtectedRoute from './components/protectedRoute';
import ViewUsers from './components/Pages/Admin/userList';

function App(){

  const [products, setProducts] = useState([])

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const response = await axios.get('http://localhost:5000/product/viewall')

        console.log(response.data)
        setProducts(response.data)

      } catch (error) {

        console.log(error)

      }

    }

    fetchProducts()

  }, 
  [])

  return(

  <BrowserRouter>

   <div className="app-container">

    
        <main className="content">

          <Routes>

            {/* User Routes */}

            <Route element={<UserLayout />}>


              <Route path="/" element={<Home products={products} />} />

              <Route path="/about" element={<About />} />

              <Route path="/contact" element={<Contact />} />

              <Route path="/signup" element={<Register />} />

              <Route path="/signin" element={<Login />} />

              <Route path="/products" element={<Products products={products} />} />

              <Route path="/profile" element={<Profile />} />


            </Route>

            {/* Admin Routes */}


              <Route path="/admin-home" element={
                <ProtectedRoute>
                  <AdminDashboard/>
                </ProtectedRoute>
              }>

               <Route path="add-product" element={<AddProduct/>} />

               <Route path="view-product" element={<ViewProducts/>}/>

               <Route path="edit-product/:id" element={<EditProduct/>} />

               <Route path="view-users" element={<ViewUsers/>}/>
              

            </Route>

          </Routes>

        </main>
      
    

    </div>

  </BrowserRouter>  

  )

}
export default App