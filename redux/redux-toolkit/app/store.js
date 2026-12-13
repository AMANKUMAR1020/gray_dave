const configureStore=require('@reduxjs/toolkit').configureStore;
const pizzaReducer =require('../features/pizza/pizzaSlice');
const burgerReducer=require('../features/burger/burgerSlice');
const reduxLogger=require('redux-logger');
const logger=reduxLogger.createLogger();
const productReducer=require('../features/products/productSlice')
const store=configureStore({
    reducer:{
        pizza:pizzaReducer,
        burger:burgerReducer,
        products:productReducer
    },
    // middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(logger)
})
module.exports=store;










// const configureStore = require('@reduxjs/toolkit').configureStore;
// const pizzaReducer = require('../features/pizza/pizzaSlice')

// const store=configureStore({
//     reducer:{
//         pizza:pizzaReducer,
//         // burger:burgerReducer
//     }
// })
// module.exports = store;
// // mudule.exports = pizzaSlice.reducer;    //Default export