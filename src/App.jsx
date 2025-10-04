// import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import { RouterProvider } from "react-router";
import { Routes } from "react-router";
import { Route } from "react-router";
import Home from "./components/Home";
import AppliedJobs from "./components/AppliedJobs";
import JObDetails from "./components/JObDetails";
import ErrorPage from "./components/ErrorPage";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Root></Root>,
//   },
// ]);




function App() {
  return (
    <>
      <h1>Hello Hasan</h1>
      {/* <RouterProvider router={router}></RouterProvider> */}

<Routes>
  <Route index element={<Root></Root>} errorElement={<ErrorPage></ErrorPage>}></Route>
  <Route path="/" element={<Home></Home>}></Route>
  <Route path="/applied" element={<AppliedJobs></AppliedJobs>}></Route>
  <Route path="/job/:id" element={<JObDetails></JObDetails>}></Route>
</Routes>

    </>
  );
}

export default App;
