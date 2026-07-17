import React, {lazy, Suspense} from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

import AppLayout from "./components/AppLayout"
import Categorys from "./components/Categorys";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";

// const element = React.createElement("h1", {id: "heading1"}, "Hello World from React");

// const element = React.createElement("div", {id: "parent"}, 
//                 React.createElement("div", {id: "child"}, 
//                     [
//                         React.createElement("h1", {id: "heading1", key: "1"}, "I'm Soumen"),
//                         React.createElement("h2", {id: "heading2", key: "2"}, "I'm H2 tag")
//                     ]
//                 )
// );

// React Element
    // const elm = <h1>React Element</h1>;
    // const jsxElement = (
    //     <div>
    //         {elm}
    //         <h1 id="heading">
    //             Hello World from JSX
    //         </h1>
    //     </div>        
    // );

// React Functional Component with return syntex
    // const HeadingComponent = () => {
    //     return <h1 id="heading">
    //             React Functional Component with return syntex
    //         </h1>
    // };

// React Functional Component without return syntex
    // const HeadingComponent2 = () => (
    //     <div>
    //         {jsxElement}
    //         {HeadingComponent()}
    //         <HeadingComponent/>
    //         <h1 id="heading">
    //             React Functional Component without return syntex
    //         </h1>
    //     </div>
    // );
const Category = lazy(()=> import("./components/Categorys"));

const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <Error />,
      children: [
        {
            index: true,
            path: "/",
            element: <Categorys />,
        },
        {
          path: "/products/:slug",
          element: <Products />,
        },
        {
            path: "/products/:category/:id",
            element: <ProductDetails />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
            path: "/category",
            element: <Suspense fallback={<h2>Loading...</h2>}><Category /></Suspense>,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
      ],
    },
  ]);

const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(jsxElement); // Render react element

root.render(<RouterProvider router={appRouter}/>); // Render react component