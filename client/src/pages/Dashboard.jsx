import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMySubscription } from "../redux/slice/subscriptionSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { currentSubscription: subscription, loading, error } = useSelector(
    (state) => state.subscription
  );

  useEffect(() => {
    dispatch(fetchMySubscription());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Loading subscription...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card max-w-xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">
          Error Loading Subscription
        </h2>
        <p className="text-gray-600 dark:text-gray-400">{error}</p>
        <button
          onClick={() => dispatch(fetchMySubscription())}
          className="btn-primary mt-4"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!subscription) {
    return (
      <div className="card max-w-xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
          No Active Subscription
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          You don't have an active subscription. Choose a plan to get started!
        </p>
        <button
          onClick={() => window.location.href = "/plans"}
          className="btn-primary"
        >
          View Plans
        </button>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "expired":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "cancelled":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="card">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Subscription
          </h2>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(subscription.status)}`}>
            {subscription.status}
          </span>
        </div>

        <div className="space-y-4">
          {/* Plan Details */}
          <div className="border-b dark:border-gray-700 pb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
              Plan Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Plan Name</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {subscription.plan?.name || "N/A"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  ${subscription.plan?.price || 0}/month
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Start Date</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {formatDate(subscription.startDate)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">End Date</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {formatDate(subscription.endDate)}
                </p>
              </div>
            </div>
          </div>

          {/* Subscription Description */}
          {subscription.plan?.description && (
            <div className="border-b dark:border-gray-700 pb-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Description
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {subscription.plan.description}
              </p>
            </div>
          )}

          {/* Features */}
          {subscription.plan?.features && subscription.plan.features.length > 0 && (
            <div className="border-b dark:border-gray-700 pb-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Features
              </h3>
              <ul className="list-disc list-inside space-y-1">
                {subscription.plan.features.map((feature, index) => (
                  <li key={index} className="text-gray-600 dark:text-gray-300">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Subscription Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              Subscription Info
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Subscription ID</p>
                <p className="font-mono text-sm text-gray-900 dark:text-white">
                  {subscription._id || subscription.id}
                </p>
              </div>
              {subscription.renewalDate && (
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Next Renewal</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {formatDate(subscription.renewalDate)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <button
            onClick={() => window.location.href = "/plans"}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200"
          >
            Change Plan
          </button>
          {subscription.status?.toLowerCase() === "active" && (
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to cancel your subscription?")) {
                  // Add cancel subscription logic here
                  console.log("Cancel subscription:", subscription._id);
                }
              }}
              className="flex-1 px-4 py-2 border border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium rounded-lg transition duration-200"
            >
              Cancel Subscription
            </button>
          )}
        </div>
      </div>
    </div>
  );
}