import { Link } from "react-router";
const Product = (props) => {
    const {name, slug, url} = props.categoryData;
    return <div className="col-6 col-sm-4 col-md-3 col-lg-2">
        <div className="catcard" data-filter="all">
        <Link className="flex-column" to={"/products/"+slug}>
            <div className="catnm">{name}</div>
        </Link>
        </div>
    </div>
};

export default Product