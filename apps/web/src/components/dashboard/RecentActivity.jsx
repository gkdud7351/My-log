import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function RecentActivity({ title, items, icon: Icon, gradient, link, renderItem }) {
  return (
    <Card className="border-0 shadow-lg overflow-hidden">
      <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>
            <CardTitle className="text-lg font-semibold">{title}</CardTitle>
          </div>
          <Link
            to={link}
            className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 group"
          >
            전체보기
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {items.length > 0 ? (
          <div className="space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200 border border-transparent hover:border-gray-200"
              >
                {renderItem(item)}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-400">
            <p>아직 데이터가 없습니다</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
