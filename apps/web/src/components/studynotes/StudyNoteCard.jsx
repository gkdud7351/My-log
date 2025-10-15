import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { motion } from "framer-motion";

const categoryLabels = {
  frontend: { label: "프론트엔드", color: "bg-blue-100 text-blue-700" },
  backend: { label: "백엔드", color: "bg-green-100 text-green-700" },
  database: { label: "데이터베이스", color: "bg-purple-100 text-purple-700" },
  devops: { label: "DevOps", color: "bg-orange-100 text-orange-700" },
  algorithms: { label: "알고리즘", color: "bg-red-100 text-red-700" },
  design: { label: "디자인", color: "bg-pink-100 text-pink-700" },
  other: { label: "기타", color: "bg-gray-100 text-gray-700" },
};

const difficultyLabels = {
  beginner: { label: "초급", color: "bg-emerald-100 text-emerald-700" },
  intermediate: { label: "중급", color: "bg-yellow-100 text-yellow-700" },
  advanced: { label: "고급", color: "bg-red-100 text-red-700" },
};

export default function StudyNoteCard({ note, index, onEdit, onDelete }) {
  const category = categoryLabels[note.category] || categoryLabels.other;
  const difficulty = difficultyLabels[note.difficulty] || difficultyLabels.beginner;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{note.title}</h3>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <Badge className={category.color}>{category.label}</Badge>
                <Badge className={difficulty.color}>{difficulty.label}</Badge>
                <span className="text-gray-500">
                  {format(new Date(note.date), "yyyy년 M월 d일", { locale: ko })}
                </span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pb-3">
          <p className="text-gray-700 line-clamp-4 whitespace-pre-wrap">{note.content}</p>
          {note.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {note.tags.slice(0, 5).map((tag) => (
                <span key={tag} className="px-2 py-1 bg-amber-50 text-amber-600 rounded-md text-xs">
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
            onClick={() => onEdit(note)}
            className="text-gray-600 hover:text-gray-900"
          >
            <Pencil className="w-4 h-4 mr-2" />
            수정
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(note.id)}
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
