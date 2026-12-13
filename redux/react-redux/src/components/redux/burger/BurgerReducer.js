// const { ORDER_BURGER} = require("./BurgerTypes")
// const initialState={
//     burgerBuns:200
// }

// const burgerReducer=(state=initialState,action)=>{
//     switch(action.type){
//         case ORDER_BURGER:
//             return{
//                 ...state,
//                 burgerBuns:state.burgerBuns - 1,
//             }
//         default:
//             return state
//     }
// }

// export default burgerReducer












const { ORDER_BURGER} = require("./BurgerTypes")
const initialState={
    burgerBuns:200
}

const burgerReducer=(state=initialState,action)=>{
    switch(action.type){
        case ORDER_BURGER:
            return{
                ...state,
                burgerBuns:state.burgerBuns - action.payload,
            }
        default:
            return state
    }
}

export default burgerReducer