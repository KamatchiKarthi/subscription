import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlans, subscribeToPlan } from "../redux/slice/subscriptionSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FiCheckCircle, 
  FiStar, 
  FiZap, 
  FiUsers,
  FiShield,
  FiTrendingUp,
  FiGift 
} from "react-icons/fi";
import { TfiCrown } from "react-icons/tfi";

export default function Plans() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { plans, loading, error } = useSelector(
    (state) => state.subscription
  );

  const { user } = useSelector((state) => state.auth);

  const [processingId, setProcessingId] = useState(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);
  const [selectedBilling, setSelectedBilling] = useState("monthly");

  useEffect(() => {
    dispatch(fetchPlans());
  }, [dispatch]);

  const handleSubscribe = async (planId) => {
    if (!user) {
      navigate("/login", { state: { from: "/plans" } });
      return;
    }

    try {
      setProcessingId(planId);
      await dispatch(subscribeToPlan(planId)).unwrap();
      navigate("/dashboard");
    } catch (err) {
      alert(err || "Subscription failed");
    } finally {
      setProcessingId(null);
    }
  };

  // Plan icons mapping
  const getPlanIcon = (planName) => {
    const name = planName?.toLowerCase() || "";
    if (name.includes("basic")) return <FiStar className="w-6 h-6" />;
    if (name.includes("pro")) return <FiZap className="w-6 h-6" />;
    if (name.includes("premium")) return <TfiCrown className="w-6 h-6" />;
    if (name.includes("enterprise")) return <FiUsers className="w-6 h-6" />;
    return <FiGift className="w-6 h-6" />;
  };

  // Gradient backgrounds for plans
  const getPlanGradient = (index) => {
    const gradients = [
      "from-blue-400 via-blue-500 to-indigo-600",
      "from-purple-400 via-purple-500 to-pink-600",
      "from-emerald-400 via-teal-500 to-cyan-600",
      "from-orange-400 via-red-500 to-pink-600",
      "from-indigo-400 via-purple-500 to-pink-600",
    ];
    return gradients[index % gradients.length];
  };

  // Price after discount (for annual)
  const getAnnualPrice = (monthlyPrice) => {
    return (monthlyPrice * 10).toFixed(2); // 2 months free
  };

  if (loading && plans.length === 0) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <TfiCrown  className="w-8 h-8 text-blue-600 animate-pulse" />
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-300"
          >
            Loading amazing plans...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl text-center max-w-md"
        >
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiShield className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch(fetchPlans())}
            className="px-6 py-3 bg-linear-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Try Again
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-linear-to-r from-blue-400 to-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-linear-to-r from-pink-400 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-20 w-80 h-80 bg-linear-to-r from-yellow-400 to-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex p-3 bg-linear-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-6"
          >
            <TfiCrown  className="w-8 h-8 text-white" />
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Choose Your Perfect Plan
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Unlock premium features and take your experience to the next level
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white dark:bg-gray-800 p-1 rounded-2xl shadow-lg mt-8">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedBilling("monthly")}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedBilling === "monthly"
                  ? "bg-linear-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              Monthly
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedBilling("annual")}
              className={`px-6 py-3 rounded-xl font-semibold transition-all relative ${
                selectedBilling === "annual"
                  ? "bg-linear-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              Annual
              <span className="absolute -top-2 -right-2 px-2 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                Save 20%
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredPlan(plan._id)}
              onHoverEnd={() => setHoveredPlan(null)}
              className="relative group"
            >
              {/* Popular Badge */}
              {index === 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="bg-linear-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg flex items-center gap-1">
                    <FiStar className="w-4 h-4" />
                    MOST POPULAR
                  </div>
                </motion.div>
              )}

              {/* Plan Card */}
              <div className="h-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl relative">
                {/* Gradient Header */}
                <div className={`h-2 bg-linear-to-r ${getPlanGradient(index)}`}></div>
                
                {/* Animated background effect on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  animate={{
                    background: hoveredPlan === plan._id 
                      ? `radial-gradient(circle at 50% 0%, ${plan.color || '#3b82f6'}, transparent 70%)`
                      : "none"
                  }}
                />

                <div className="p-8">
                  {/* Plan Icon */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`w-16 h-16 rounded-2xl bg-linear-to-r ${getPlanGradient(index)} flex items-center justify-center text-white shadow-lg mb-6`}
                  >
                    {getPlanIcon(plan.name)}
                  </motion.div>

                  {/* Plan Name & Description */}
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-bold text-gray-900 dark:text-white">
                        ${selectedBilling === "monthly" 
                          ? plan.price 
                          : getAnnualPrice(plan.price)
                        }
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 mb-1">
                        /{selectedBilling === "monthly" ? "month" : "year"}
                      </span>
                    </div>
                    {selectedBilling === "annual" && (
                      <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                        Save ${(plan.price * 12 - getAnnualPrice(plan.price)).toFixed(2)} per year
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features?.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-3 text-gray-600 dark:text-gray-400"
                      >
                        <FiCheckCircle className={`w-5 h-5 shrink-0 text-gradient-to-r ${getPlanGradient(index)}`} />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Subscribe Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSubscribe(plan._id)}
                    disabled={processingId === plan._id}
                    className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all relative overflow-hidden ${
                      processingId === plan._id
                        ? "opacity-75 cursor-not-allowed"
                        : ""
                    }`}
                  >
                    <div className={`absolute inset-0 bg-linear-to-r ${getPlanGradient(index)} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                    <span className="relative flex items-center justify-center gap-2">
                      {processingId === plan._id ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <TfiCrown  className="w-5 h-5" />
                          Subscribe Now
                        </>
                      )}
                    </span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <FiShield className="w-5 h-5 text-green-500" />
              <span>30-day money back</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <FiTrendingUp className="w-5 h-5 text-blue-500" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <FiUsers className="w-5 h-5 text-purple-500" />
              <span>10k+ active users</span>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
}