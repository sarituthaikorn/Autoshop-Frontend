import { configureStore } from '@reduxjs/toolkit';
import dealerReducer from './DealerSlice';
import carReducer from './CarSlice';
import userReducer from './UserSlice';
import resehistoryReducer from './resehistory';

const store = configureStore({
    reducer: {
        dealer: dealerReducer,
        car: carReducer,
        user: userReducer,
        resehistory: resehistoryReducer,
    },
});
export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;