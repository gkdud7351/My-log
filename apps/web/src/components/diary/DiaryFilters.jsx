import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Smile, Meh, Frown, SmilePlus, Angry, Grid } from "lucide-react";

export default function DiaryFilters({ currentFilter, onFilterChange }) {
  return (
    <div className="mb-6">
      <Tabs value={currentFilter} onValueChange={onFilterChange}>
        <TabsList className="bg-white shadow-md">
          <TabsTrigger value="all" className="gap-2">
            <Grid className="w-4 h-4" />
            전체
          </TabsTrigger>
          <TabsTrigger value="great" className="gap-2">
            <SmilePlus className="w-4 h-4 text-emerald-500" />
            최고
          </TabsTrigger>
          <TabsTrigger value="good" className="gap-2">
            <Smile className="w-4 h-4 text-blue-500" />
            좋음
          </TabsTrigger>
          <TabsTrigger value="okay" className="gap-2">
            <Meh className="w-4 h-4 text-gray-500" />
            보통
          </TabsTrigger>
          <TabsTrigger value="bad" className="gap-2">
            <Frown className="w-4 h-4 text-orange-500" />
            안좋음
          </TabsTrigger>
          <TabsTrigger value="terrible" className="gap-2">
            <Angry className="w-4 h-4 text-red-500" />
            최악
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
