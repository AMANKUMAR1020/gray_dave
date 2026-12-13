import { combineReducers } from 'redux'
import pizzaReducer from './pizza/PizzaReducer'
import burgerReducer from './burger/BurgerReducer'
import productReducer from './products/ProductsReducers'

const rootReducer = combineReducers({
    pizza:pizzaReducer,
    burger:burgerReducer,
    product: productReducer
})

export default rootReducer