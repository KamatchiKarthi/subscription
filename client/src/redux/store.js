// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/authslice";
import subscriptionReducer from "../redux/slice/subscriptionSlice";
import themeReducer  from './slice/themeslice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    subscription: subscriptionReducer,
     theme: themeReducer,
  },
});
export default store;
