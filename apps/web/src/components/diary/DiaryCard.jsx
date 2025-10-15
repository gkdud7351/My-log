import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Smile, Meh, Frown, SmilePlus, Angry } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { motion } from "framer-motion";

const moodIcons = {
  great: { icon: SmilePlus, color: "text-emerald-500 bg-emerald-50" },
  good: { icon: Smile, color: "text-blue-500 bg-blue-50" },
  okay: { icon: Meh, color: "text-gray-500 bg-gray-50" },
  bad: { icon: Frown, color: "text-orange-500 bg-orange-50" },
  terrible: { icon: Angry, color: "text-red-500 bg-red-50" },
};

export default function DiaryCard({ entry, index, onEdit, onDelete }) {
  const MoodIcon = moodIcons[entry.mood]?.icon || Smile;
  const moodColor = moodIcons[entry.mood]?.color || "text-gray-500 bg-gray-50";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
        {entry.images?.[0] && (
          <div className="h-48 overflow-hidden">
            <img
              src={entry.images[0]}
              alt={entry.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{entry.title}</h3>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span>{format(new Date(entry.date), "yyyy년 M월 d일", { locale: ko })}</span>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${moodColor}`}>
                  <MoodIcon className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pb-3">
          <p className="text-gray-700 line-clamp-3">{entry.content}</p>
          {entry.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {entry.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="px-2 py-1 bg-pink-50 text-pink-600 rounded-md text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end gap-2 border-t bg-gray-50">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(entry)}
            className="text-gray-600 hover:text-gray-900"
          >
            <Pencil className="w-4 h-4 mr-2" />
            수정
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(entry.id)}
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            삭제
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
