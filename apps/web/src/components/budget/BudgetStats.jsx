import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

export default function BudgetStats({ totalIncome, totalExpense }) {
  const balance = totalIncome - totalExpense;

  const stats = [
    {
      title: "총 수입",
      value: `₩${totalIncome.toLocaleString()}`,
      icon: TrendingUp,
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50",
    },
    {
      title: "총 지출",
      value: `₩${totalExpense.toLocaleString()}`,
      icon: TrendingDown,
      gradient: "from-rose-500 to-pink-500",
      bgGradient: "from-rose-50 to-pink-50",
    },
    {
      title: "잔액",
      value: `₩${balance.toLocaleString()}`,
      icon: DollarSign,
      gradient: balance >= 0 ? "from-blue-500 to-indigo-500" : "from-gray-500 to-gray-600",
      bgGradient: balance >= 0 ? "from-blue-50 to-indigo-50" : "from-gray-50 to-gray-100",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className={`border-0 shadow-lg bg-gradient-to-br ${stat.bgGradient}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-md`}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
