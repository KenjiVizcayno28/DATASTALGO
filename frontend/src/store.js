import { configureStore } from '@reduxjs/toolkit';
import { productsListReducer } from './reducers/productReducers';
import { thunk } from 'redux-thunk';
import { userLoginReducer } from './reducers/userReducers';

const reducers = {
    productList: productsListReducer,
    userLogin: userLoginReducer,
};

const userInfoFromStorage = localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo'))
    : null;

const initialState = {
    userLogin: { userInfo: userInfoFromStorage },
};

const middleware = [thunk];

const store = configureStore({
    reducer: reducers,
    preloadedState: initialState,
    middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({ thunk: false }).concat(thunk),
});

export default store;