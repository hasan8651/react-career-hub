import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";

import './index.css'
import { createBrowserRouter } from 'react-router';
import Root from './components/Root';
import ErrorPage from './components/ErrorPage';
import Home from './components/Home';
import AppliedJobs from './components/AppliedJobs';
import JObDetails from './components/JObDetails';
import { RouterProvider } from 'react-router';

const router = createBrowserRouter([
  {
    path:"/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
      {
        path:'/',
        element: <Home></Home>
      },
      {
        path:'/applied',
        element:<AppliedJobs></AppliedJobs>,
        loader:()=> fetch('/jobs.json')
      },
      {
        path:'/job/:id',
        element:<JObDetails></JObDetails>,
        loader:()=> fetch('/jobs.json')
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>

<RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
