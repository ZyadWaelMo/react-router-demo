import Home from './pages/Home'
import Products from './pages/Products'
import Errors from './pages/Errors'
import Layout from './pages/Layout'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    errorElement: <Errors/>,
    children: [
      {path: '/' , element:<Home/>},
      {path: '/products' , element:<Products/>}
    ]
  }
])
function App() {

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
