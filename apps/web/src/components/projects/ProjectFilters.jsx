import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Grid, Lightbulb, Zap, CheckCircle2, Pause } from "lucide-react";

export default function ProjectFilters({ currentFilter, onFilterChange }) {
  return (
    <div className="mb-6">
      <Tabs value={currentFilter} onValueChange={onFilterChange}>
        <TabsList className="bg-white shadow-md">
          <TabsTrigger value="all" className="gap-2">
            <Grid className="w-4 h-4" />
            전체
          </TabsTrigger>
          <TabsTrigger value="planning" className="gap-2">
            <Lightbulb className="w-4 h-4 text-gray-500" />
            계획중
          </TabsTrigger>
          <TabsTrigger value="in_progress" className="gap-2">
            <Zap className="w-4 h-4 text-blue-500" />
            진행중
          </TabsTrigger>
          <TabsTrigger value="completed" className="gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            완료
          </TabsTrigger>
          <TabsTrigger value="on_hold" className="gap-2">
            <Pause className="w-4 h-4 text-orange-500" />
            보류
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
