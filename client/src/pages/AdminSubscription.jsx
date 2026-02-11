import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllSubscriptions } from "../redux/slice/subscriptionSlice";
import {
  FaCrown,
  FaCalendarAlt,
  FaEnvelope,
  FaUser,
  FaSpinner,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function AdminSubscriptions() {
  const dispatch = useDispatch();
  const {
    allSubscriptions: subs,
    loading,
    error,
  } = useSelector((state) => state.subscription);

  useEffect(() => {
    dispatch(fetchAllSubscriptions());
  }, [dispatch]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: {
        icon: FaCheckCircle,
        color:
          "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
        label: "Active",
      },
      expired: {
        icon: FaTimesCircle,
        color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
        label: "Expired",
      },
      cancelled: {
        icon: FaExclamationTriangle,
        color:
          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
        label: "Cancelled",
      },
    };

    const config = statusConfig[status?.toLowerCase()] || statusConfig.expired;
    const Icon = config.icon;

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${config.color}`}
      >
        <Icon className="w-3.5 h-3.5" />
        {config.label}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getDaysRemaining = (endDate) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = end - now;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <FaSpinner className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400">
            Loading subscriptions...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaExclamationTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Failed to Load
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => dispatch(fetchAllSubscriptions())}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <FaCrown className="text-yellow-500" />
          Subscriptions Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Total active subscriptions:{" "}
          {subs.filter((s) => s.status === "active").length} / {subs.length}
        </p>
      </div>

      {/* Subscriptions Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Subscriber
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Plan
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Start Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Expiry Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Days Left
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Price
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {subs.map((sub) => {
                const daysRemaining = getDaysRemaining(sub.endDate);
                return (
                  <tr
                    key={sub._id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    {/* Subscriber Info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="shrink-0 h-9 w-9 bg-linear-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                          <FaUser className="h-4 w-4 text-white" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {sub.user?.name || "N/A"}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                            <FaEnvelope className="w-3 h-3" />
                            {sub.user?.email || "N/A"}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Plan */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FaCrown className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {sub.plan?.name || "N/A"}
                        </span>
                      </div>
                      {sub.plan?.description && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                          {sub.plan.description}
                        </p>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">{getStatusBadge(sub.status)}</td>

                    {/* Start Date */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FaCalendarAlt className="w-3.5 h-3.5 text-gray-400" />
                        {formatDate(sub.startDate)}
                      </div>
                    </td>

                    {/* End Date */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <FaCalendarAlt className="w-3.5 h-3.5 text-gray-400" />
                        {formatDate(sub.endDate)}
                      </div>
                    </td>

                    {/* Days Remaining */}
                    <td className="px-6 py-4">
                      {sub.status?.toLowerCase() === "active" ? (
                        <span
                          className={`text-sm font-medium ${
                            daysRemaining <= 7
                              ? "text-red-600 dark:text-red-400"
                              : daysRemaining <= 30
                                ? "text-yellow-600 dark:text-yellow-400"
                                : "text-green-600 dark:text-green-400"
                          }`}
                        >
                          {daysRemaining > 0
                            ? `${daysRemaining} days`
                            : "Expired"}
                        </span>
                      ) : (
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          —
                        </span>
                      )}
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        ${sub.plan?.price || 0}/mo
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {subs.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCrown className="w-6 h-6 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No Subscriptions Yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              There are no subscriptions to display.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
