
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import RootLayout from './layouts/RootLayout';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';

const router= createBrowserRouter([
  {
    path:"/",
    element: <RootLayout/>,
    children: [
      {index:true , element:<Home/>},
      {path:"cart", element:<Cart/>},
      {path:"about", element:<About/>},
      { path: "product/:id", element: <ProductDetails/> }
    ],
  },
]);

function App() {

  return (
    <>
    <RouterProvider router= {router}/>
    </>
  )
}

export default App
