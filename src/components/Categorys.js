import { useEffect, useState } from "react";

import ShimmerCard from "./ShimmerCard";
import Category from "./Category";
// import { categoryObject }  from "../utils/mockData"

const Categorys = () => {
    const [category, setCategory] = useState([]);
    const [filteredCategory, setfilteredCategory] = useState([]);
    const [searchText, setSearchText] = useState('');


    useEffect(()=>{
        fetchData();
    }, []);

    const fetchData = async () => {        
        const url = 'https://dummyjson.com/products/categories';
        try{
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
            // "?" Optional chaining
            setCategory(data);
            setfilteredCategory(data)
        }catch(error){
            console.error(error.message);
        }        
    }

    return (<section id="category">
         <div className="container">
            <div className="text-center mb-5" data-aos="fade-up">
               <span className="slbl">What We Offer</span>
               
               <h2 className="stitle">Browse by <span>Category</span></h2>
               <div className="sline"></div>
               {/* <div className="d-flex justify-content-evenly">
                    <button onClick={()=>{
                        const filterObject = category.filter((product)=> product.category === "beauty");
                        setfilteredCategory(filterObject);
                        setSearchText('');
                    }}>Beauty</button>
                    <button onClick={()=>{
                        const filterObject = category.filter((product)=> product.category === "fragrances");
                        setfilteredCategory(filterObject);
                        setSearchText('');
                    }}>Fragrances</button>
                    <button onClick={()=>{
                        const filterObject = category.filter((product)=> product.category === "groceries");
                        setfilteredCategory(filterObject);
                        setSearchText('');
                    }}>Groceries</button>
                    <button onClick={()=>{
                        const filterObject = category.filter((product)=> product.category === "furniture");
                        setfilteredCategory(filterObject);
                        setSearchText('');
                    }}>Furniture</button>
                </div> */}

                <div className="d-flex justify-content-center">
                    <input type="text" className="inputSearch" value={searchText} 
                    onChange={(e)=>{
                        setSearchText(e.target.value)
                    }}/>
                    <button
                    onClick={()=>{
                        const filterObject = category.filter((product)=> product.name.toLowerCase().includes(searchText.toLowerCase()))
                        setfilteredCategory(filterObject);
                    }}
                    >Search</button>
               </div>
            </div>
            {
                category.length === 0 ? 
                <ShimmerCard/>:
                <div className="row g-3 justify-content-center">
                    {filteredCategory.map((category) => <Category key={category.slug} categoryData={category}/>
                    )}
                </div>
            }
         </div>
      </section>
    )
};

export default Categorys;