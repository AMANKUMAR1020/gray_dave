// import { createStore,applyMiddleware } from 'redux'
// import rootReducer from './rootReducer';
// import logger from 'react-logger'
// import { composeWithDevTools } from 'redux-devtools-extension'

// const store = createStore(rootReducer,applyMiddleware(logger))
// export default store;








import { createStore, applyMiddleware } from 'redux';
import rootReducer from './rootReducer';
import logger from 'redux-logger';
import { composeWithDevTools } from 'redux-devtools-extension';
import {thunk} from 'redux-thunk';

const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(logger, thunk))
);

export default store;
