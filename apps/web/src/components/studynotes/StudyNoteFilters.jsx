import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Grid, Code, Server, Database, Cloud, Zap, Palette } from "lucide-react";

export default function StudyNoteFilters({ currentFilter, onFilterChange }) {
  return (
    <div className="mb-6">
      <Tabs value={currentFilter} onValueChange={onFilterChange}>
        <TabsList className="bg-white shadow-md">
          <TabsTrigger value="all" className="gap-2">
            <Grid className="w-4 h-4" />
            전체
          </TabsTrigger>
          <TabsTrigger value="frontend" className="gap-2">
            <Code className="w-4 h-4 text-blue-500" />
            프론트엔드
          </TabsTrigger>
          <TabsTrigger value="backend" className="gap-2">
            <Server className="w-4 h-4 text-green-500" />
            백엔드
          </TabsTrigger>
          <TabsTrigger value="database" className="gap-2">
            <Database className="w-4 h-4 text-purple-500" />
            DB
          </TabsTrigger>
          <TabsTrigger value="devops" className="gap-2">
            <Cloud className="w-4 h-4 text-orange-500" />
            DevOps
          </TabsTrigger>
          <TabsTrigger value="algorithms" className="gap-2">
            <Zap className="w-4 h-4 text-red-500" />
            알고리즘
          </TabsTrigger>
          <TabsTrigger value="design" className="gap-2">
            <Palette className="w-4 h-4 text-pink-500" />
            디자인
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
