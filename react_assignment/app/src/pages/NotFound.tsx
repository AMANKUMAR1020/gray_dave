import { useNavigate } from "react-router-dom"


function NotFound(){
    const back = useNavigate();

    return (
        <div>
            <p>Page you are looking present</p>
            <p onClick={()=>{back(-1)}}>Go Back </p>
        </div>
    )
}

export default NotFound;
