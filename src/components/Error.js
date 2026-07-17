import { useRouteError } from "react-router";

const Error = () =>{
    const error = useRouteError();
    return (
        <div className="container text-center">
            <h2>Error</h2>
            <p>{error.status} : {error.statusText}</p>
        </div>
    )
}

export default Error;