import React from 'react';
import { connect } from 'react-redux';
import { orderBurger } from './redux/burger/BurgerActions';
import "../App.css"

function BurgerBox(props) {
    console.log(props);
    
  return (
    <div className='container'>
        <h2 className="text">Number of BurgerBuns available - {props.burgerBuns}</h2>
        <button className="btn" onClick={props.orderBurger}>Order burger</button>
      
    </div>
  )
}

const mapStateToProps=(state)=>{
    return{
        // burgerBuns:state.burgerBuns
        burgerBuns:state.burger.burgerBuns
    }
}
const mapDispatchToProps=(dispatch)=>{
    return{
        orderBurger :()=>  dispatch(orderBurger())
    }
}
export default connect(mapStateToProps,mapDispatchToProps)(BurgerBox);
