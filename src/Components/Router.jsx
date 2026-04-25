import { createBrowserRouter } from 'react-router-dom'
import Home from '../Pages/Home.'
import About from '../Pages/About'
import Restaurant from '../Pages/Restaurant'
import Offers from '../Pages/Offers'
import Order from '../Pages/Order'
import Contact from '../Pages/Contact'

import Layout from './Layout'
import { Children } from 'react'
import ProductDetails from './Productdetails'


export const router = createBrowserRouter([

    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: '/about',
                element:<About />
            },
            {
                path: '/restaurant',
                element: <Restaurant />
            },  

             {
              path: "/product-details/:id",
              element: <ProductDetails />,
      },
            {
                path: '/offers',
                element: <Offers />
            },
            {
                path: '/my-orders',
                element: <Order />
            },
            {
                path: '/contact',
                element:<Contact />
            }
        ],
    },
])