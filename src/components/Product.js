import { Link } from "react-router";
const Product = (props) => {
    const {id, category, title, brand, images, description, price, rating} = props.productData;
    return (
            <div className="col-sm-6 col-lg-4 mwrap" data-c="burgers" data-aos="fade-up">
                
        <Link to={"/products/"+category+"/"+id}>
                <div className="mcard">
                    <div className="mimg">
                    <img src={images?.[0]} alt={title}/>
                    <div className="mbdg hot"><i className="fas fa-star"></i> Hot</div>
                    <div className="mhrt"><i className="far fa-heart"></i></div>
                    </div>
                    <div className="mbody">
                    <div className="mcat">{brand}</div>
                    <div className="mtit">{title}</div>
                    <div className="mdesc">{description}</div>
                    <div className="mfoot">
                        <div>
                            <div className="mprice">${price} <small>$18.99</small></div>
                            <div className="mstars"><i className="fas fa-star"></i> <span>({rating})</span></div>
                        </div>
                        <button className="madd" title="View Details"><i className="fas fa-plus"></i></button>
                    </div>
                    </div>
                </div>
                </Link>
            </div>
    )
    
    
};

export default Product