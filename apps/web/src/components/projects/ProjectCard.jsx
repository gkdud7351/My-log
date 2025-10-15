import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const statusLabels = {
  planning: { label: "계획중", color: "bg-gray-100 text-gray-700" },
  in_progress: { label: "진행중", color: "bg-blue-100 text-blue-700" },
  completed: { label: "완료", color: "bg-emerald-100 text-emerald-700" },
  on_hold: { label: "보류", color: "bg-orange-100 text-orange-700" },
};

export default function ProjectCard({ project, index, onEdit, onDelete }) {
  const status = statusLabels[project.status] || statusLabels.planning;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group h-full flex flex-col">
        {project.images?.[0] && (
          <div className="h-48 overflow-hidden">
            <img
              src={project.images[0]}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
              <Badge className={status.color}>{status.label}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pb-3 flex-1">
          <p className="text-gray-700 line-clamp-3 mb-4">{project.description}</p>
          {project.tech_stack?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.tech_stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
              {project.tech_stack.length > 4 && (
                <span className="px-2 py-1 bg-gray-50 text-gray-600 rounded-md text-xs">
                  +{project.tech_stack.length - 4}
                </span>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between gap-2 border-t bg-gray-50">
          <div className="flex gap-2">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(project)}
              className="text-gray-600 hover:text-gray-900"
            >
              <Pencil className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(project.id)}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
