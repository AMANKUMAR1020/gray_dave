import { orderPizza } from "./redux";
import { useDispatch, useSelector } from "react-redux"

function HookContainer() {
 const pizzaBase =  useSelector(state=>state.pizza.pizzaBase)
 const dispatch = useDispatch();
 console.log(useDispatch())

 return (
    <div className='container'>
        <h2 className="text">Number of Pizza Base available - {pizzaBase}</h2>
        <button className="btn" onClick={()=>dispatch(orderPizza())}>Order Pizza</button>      
    </div>
  )
}
export default HookContainer