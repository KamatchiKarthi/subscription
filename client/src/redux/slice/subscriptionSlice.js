import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utlies/axios";

/**
 * Fetch all plans
 */
export const fetchPlans = createAsyncThunk(
  "subscription/fetchPlans",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("api/plans");
      return data.plans;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch plans"
      );
    }
  }
);

/**
 * Subscribe to plan
 */
export const subscribeToPlan = createAsyncThunk(
  "subscription/subscribeToPlan",
  async (planId, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`api/subscribe/${planId}`);
      return data.subscription;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Subscription failed"
      );
    }
  }
);

/**
 * Fetch current user's subscription
 */
export const fetchMySubscription = createAsyncThunk(
  "subscription/fetchMySubscription",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/my-subscription");
      return data.subscription;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch subscription"
      );
    }
  }
);

/**
 * Fetch all subscriptions (admin)
 */
export const fetchAllSubscriptions = createAsyncThunk(
  "subscription/fetchAllSubscriptions",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/admin/subscriptions");
      return data.subscriptions;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch subscriptions"
      );
    }
  }
);

const subscriptionSlice = createSlice({
  name: "subscription",
  initialState: {
    plans: [],
    currentSubscription: null,
    allSubscriptions: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearSubscriptionState: (state) => {
      state.currentSubscription = null;
      state.allSubscriptions = [];
      state.plans = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder

      // Fetch Plans
      .addCase(fetchPlans.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.plans = action.payload;
      })
      .addCase(fetchPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Subscribe
      .addCase(subscribeToPlan.pending, (state) => {
        state.loading = true;
      })
      .addCase(subscribeToPlan.fulfilled, (state, action) => {
        state.loading = false;
        state.currentSubscription = action.payload;
      })
      .addCase(subscribeToPlan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // My Subscription
      .addCase(fetchMySubscription.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMySubscription.fulfilled, (state, action) => {
        state.loading = false;
        state.currentSubscription = action.payload;
      })
      .addCase(fetchMySubscription.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Admin Subscriptions
      .addCase(fetchAllSubscriptions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllSubscriptions.fulfilled, (state, action) => {
        state.loading = false;
        state.allSubscriptions = action.payload;
      })
      .addCase(fetchAllSubscriptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSubscriptionState } =
  subscriptionSlice.actions;

export default subscriptionSlice.reducer;
