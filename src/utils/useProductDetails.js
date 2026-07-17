import { useState, useEffect } from "react";

const useProductDetails = (id) => {
    const [productInfo, setProductInfo] = useState(null);
    useEffect(()=>{
        fetchProduct();
    }, []);
    
    const fetchProduct = async () =>{
        const url = `https://dummyjson.com/products/${id}`;
        try{
            const response = await fetch(url);
            const data = await response.json();
            console.log('Product details :- ', data);
            setProductInfo(data);
        }catch(error){
            console.error(error.message);
        }
    }
    return productInfo;

}

export default useProductDetails;