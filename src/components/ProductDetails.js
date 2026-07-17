import { useParams } from "react-router";

import Reviews from "./Reviews";
import useProductDetails from "../utils/useProductDetails";
import useOnlineStatus from "../utils/useOnlineStatus";

const ProductDetails = () => {
    const {id} = useParams();
    const productInfo = useProductDetails(id);
    const onlineStatus = useOnlineStatus();
    
    const {price, title, images, brand, description, availabilityStatus, reviews=[]} = productInfo || {};
    
    if(!onlineStatus) {
        return <h2>You are offline</h2>
    }

    return (
    <section id="about">
      <div className="container">
         <div className="row align-items-center g-5">
            <div className="col-lg-5" data-aos="fade-right">
               <div className="astack">
                  <div className="aexp"><span className="anum">$ {price}</span></div>
                  <div className="amain"><img src={images?.[0]} alt={title}/></div>
               </div>
            </div>
            <div className="col-lg-7" data-aos="fade-left">
               <span className="slbl">{availabilityStatus}</span>
               <h2 className="stitle text-start"><span>{title}</span></h2>
               <div className="sline lft"></div>
               <p className="sdesc mb-4">{description}</p>
               <div className="mb-4">
                {reviews?.map((review, i)=> <Reviews key={i} reviewData={review}/>)}
               </div>
               {onlineStatus}
            </div>
         </div>
      </div>
   </section>
    )
}

export default ProductDetails;