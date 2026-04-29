import React, { Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Blog, Contact, Home, Servis } from './router/router'
import Layout from './pages/Layout/Layout'
import  "./lib/i18n";


export default function App() {
  let  router=createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
          index:true, 
          element:(
            <Suspense fallback={<div>Load...</div>}>
              <Home />
            </Suspense>
          )
        },
        {
          path:"/servis",
          element:(
            <Suspense fallback={<div>Load...</div>}>
              <Servis/>
            </Suspense>
          )
        },
        {
          path:"/blog",
          element:(
            <Suspense fallback={<div>Load...</div>}>
              <Blog/>
            </Suspense>
          )
        },
        {
          path:"/contact",
          element:(
            <Suspense fallback={<div>Load...</div>}>
              <Contact/>
            </Suspense>
          )
        }
      ]
    }
  ])
  return <RouterProvider router={router}/>
}
