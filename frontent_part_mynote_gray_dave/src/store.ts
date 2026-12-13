import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './features/counter/counterSlice'
import windowReducer from './features/counter/windowSlice'
import authReducer from './features/counter/authSlice'
import { setupListeners } from '@reduxjs/toolkit/query'
import { pokemonApi } from './services/pokemon'
import { touristApi } from './services/tourist'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    window: windowReducer,
    auth: authReducer,
    [pokemonApi.reducerPath]: pokemonApi.reducer,
    [touristApi.reducerPath]: touristApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(pokemonApi.middleware)
      .concat(touristApi.middleware), // ✅ Both APIs middleware
})

// ✅ setupListeners for both APIs
setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
