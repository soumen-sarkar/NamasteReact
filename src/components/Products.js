import { useEffect, useState } from "react";

import ShimmerCard from "./ShimmerCard";
import Product from "./Product";
import { useParams } from "react-router";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setfilteredProducts] = useState([]);
    const [searchText, setSearchText] = useState('');
    const {slug} = useParams();


    useEffect(()=>{
        fetchData();
    }, []);

    const fetchData = async () => {
        const url = `https://dummyjson.com/products/category/${slug}`;
        try{
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
            // "?" Optional chaining
            setProducts(data?.products);
            setfilteredProducts(data?.products)
        }catch(error){
            console.error(error.message);
        }        
    }

    return (
        <section id="menu">
         <div className="container">
            <div className="text-center mb-5" data-aos="fade-up">
               {/* <span className="slbl">What's Cooking</span> */}
               <h2 className="stitle">Our <span>Products</span></h2>
               <div className="sline"></div>
            </div>
            <div className="text-center mb-4" data-aos="fade-up">
               <button className="filtbtn active" data-f="all">All</button>
               <button className="filtbtn" data-f="burgers">Burgers</button>
               <button className="filtbtn" data-f="pizza">Pizza</button>
               <button className="filtbtn" data-f="chicken">Chicken</button>
               <button className="filtbtn" data-f="wraps">Wraps</button>
               <button className="filtbtn" data-f="desserts">Desserts</button>
               <button className="filtbtn" data-f="pasta">Pasta</button>
            </div>
            <div className="row g-4" id="mgrid"> 
               {filteredProducts.map((product) => 
                <Product key={product.id} productData={product}/>
               )}
            </div>
            </div>
      </section>
    )
};

export default Products;