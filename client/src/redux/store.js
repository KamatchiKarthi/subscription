// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/authslice";
import subscriptionReducer from "../redux/slice/subscriptionSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    subscription: subscriptionReducer,
  },
});
export default store;
