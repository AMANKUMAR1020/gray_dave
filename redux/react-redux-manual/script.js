// const redux = require('redux')
// const createStore = redux.createStore
// const ORDER_PIZZA = 'ORDER_PIZZA'

// //Action
// const action = {
//     type:ORDER_PIZZA,
// }

// //Action Creator
// function orderPizza(){
//     return{
//         type:ORDER_PIZZA,
//     }
// }

// //Reducer
// const initialState ={s
//     pizzaBase:100,
// }

// const reducer = (state=initialState,action)=>{
//     switch(action.type){
//         case ORDER_PIZZA:{
//             return{
//                 ...state,
//                 pizzaBase: state.pizzaBase - 1
//             }
//         }
//         default:
//             return state;
//     }
// }

// //STORE
// // 1- Store needs to hold application state.

// const store = createStore(reducer);

// // 2- It exposes a method called getState which gives your application access to the current state in the store.
// console.log("Initial State", store.getState());


// // 3- Registers listeners via subscribe(listener)
// const unsubscribe = store.subscribe(()=>console.log("Upadate State", store.getState()));


// // 4- Allows state to be updated via dispatch(action)
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());
// unsubscribe();
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());









// const redux = require('redux')
// const createStore = redux.createStore
// const ORDER_PIZZA = 'ORDER_PIZZA'
// const ORDER_BURGER = 'ORDER_BURGER'o

// //Action Creator
// function orderPizza(){
//     return{
//         type:ORDER_PIZZA,
//     }
// }
// function orderBurger(){
//     return{
//         type:ORDER_BURGER,
//     }
// }

// //Reducer
// const initialState ={
//     pizzaBase:100,
//     burgerBuns: 200,
// }

// const reducer = (state=initialState,action)=>{
//     switch(action.type){
//         case ORDER_PIZZA:{
//             return{
//                 ...state,
//                 pizzaBase: state.pizzaBase - 1
//             }
//         }
//         case ORDER_BURGER:{
//             return{
//                 ...state,
//                 burgerBuns: state.burgerBuns - 1
//             }
//         }
//         default:
//             return state;
//     }
// }

// //STORE
// const store = createStore(reducer);
// console.log("Initial State", store.getState());
// const unsubscribe = store.subscribe(()=>console.log("Upadate State", store.getState()));
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());
// store.dispatch(orderBurger());
// store.dispatch(orderBurger());
// unsubscribe();
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());










// const redux = require('redux')
// const createStore = redux.createStore
// const ORDER_PIZZA = 'ORDER_PIZZA'
// const ORDER_BURGER = 'ORDER_BURGER'

// //Action Creator
// function orderPizza(){
//     return{
//         type:ORDER_PIZZA,
//     }
// }
// function orderBurger(){
//     return{
//         type:ORDER_BURGER,
//     }
// }

// //Reducer
// const initialStateForPizza = {
//     pizzaBase:100
// }
// const initialStateForBurger = {
//     burgerBuns: 200
// }

// const reducerPizza = (state=initialStateForPizza,action)=>{
//     switch(action.type){
//         case ORDER_PIZZA:{
//             return{
//                 ...state,
//                 pizzaBase: state.pizzaBase - 1
//             }
//         }
//         default:
//             return state;
//     }
// }
// const reducerBurger = (state=initialStateForBurger,action)=>{
//     switch(action.type){
//         case ORDER_BURGER:{
//             return{
//                 ...state,
//                 burgerBuns: state.burgerBuns - 1
//             }
//         }
//         default:
//             return state;
//     }
// }

// //STORE
// const store = createStore(reducerBurger);
// console.log("Initial State", store.getState());
// const unsubscribe = store.subscribe(()=>console.log("Upadate State", store.getState()));
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());
// store.dispatch(orderBurger());
// store.dispatch(orderBurger());
// unsubscribe();
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());











// const redux = require('redux')
// const createStore = redux.createStore
// const combineReducers = redux.combineReducers
// const ORDER_PIZZA = 'ORDER_PIZZA'
// const ORDER_BURGER = 'ORDER_BURGER'

// //Action Creator
// function orderPizza(){
//     return{
//         type:ORDER_PIZZA,
//     }
// }
// function orderBurger(){
//     return{
//         type:ORDER_BURGER,
//     }
// }

// //Reducer
// const initialStateForPizza = {
//     pizzaBase:100
// }
// const initialStateForBurger = {
//     burgerBuns: 200
// }

// const reducerPizza = (state=initialStateForPizza,action)=>{
//     switch(action.type){
//         case ORDER_PIZZA:{
//             return{
//                 ...state,
//                 pizzaBase: state.pizzaBase - 1
//             }
//         }
//         default:
//             return state;
//     }
// }
// const reducerBurger = (state=initialStateForBurger,action)=>{
//     switch(action.type){
//         case ORDER_BURGER:{
//             return{
//                 ...state,
//                 burgerBuns: state.burgerBuns - 1
//             }
//         }
//         default:
//             return state;
//     }
// }

// //STORE
// const rootReducer = combineReducers({
//     pizza:reducerPizza,
//     burger: reducerBurger
// })
// const store = createStore(rootReducer);
// console.log("Initial State", store.getState());
// const unsubscribe = store.subscribe(()=>console.log("Upadate State", store.getState()));
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());
// store.dispatch(orderBurger());
// store.dispatch(orderBurger());
// unsubscribe();
// store.dispatch(orderPizza());
// store.dispatch(orderPizza());










const redux = require('redux')
const createStore = redux.createStore;
const combineReducers = redux.combineReducers;
const reduxLogger = require('redux-logger');
const logger = reduxLogger.createLogger();
const applyMiddleware=redux.applyMiddleware;
const ORDER_PIZZA = 'ORDER_PIZZA'
const ORDER_BURGER = 'ORDER_BURGER'

//Action Creator
function orderPizza(){
    return{
        type:ORDER_PIZZA,
    }
}
function orderBurger(){
    return{
        type:ORDER_BURGER,
    }
}

//Reducer
const initialStateForPizza = {
    pizzaBase:100
}
const initialStateForBurger = {
    burgerBuns: 200
}

const reducerPizza = (state=initialStateForPizza,action)=>{
    switch(action.type){
        case ORDER_PIZZA:{
            return{
                ...state,
                pizzaBase: state.pizzaBase - 1
            }
        }
        default:
            return state;
    }
}
const reducerBurger = (state=initialStateForBurger,action)=>{
    switch(action.type){
        case ORDER_BURGER:{
            return{
                ...state,
                burgerBuns: state.burgerBuns - 1
            }
        }
        default:
            return state;
    }
}

//STORE
const rootReducer = combineReducers({
    pizza:reducerPizza,
    burger: reducerBurger
})
const store = createStore(rootReducer,applyMiddleware(logger));
console.log("Initial State", store.getState());
const unsubscribe = store.subscribe(()=>{});
store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderBurger());
store.dispatch(orderBurger());
unsubscribe();
store.dispatch(orderPizza());
store.dispatch(orderPizza());