import { useState } from "react";
import { entity } from "@/entities/entity";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import DiaryForm from "../components/diary/DiaryForm";
import DiaryCard from "../components/diary/DiaryCard";
import DiaryFilters from "../components/diary/DiaryFilters";

export default function Diary() {
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [moodFilter, setMoodFilter] = useState("all");
  const queryClient = useQueryClient();

  const { data: entries = [], isLoading } = useQuery({
    queryKey: ["diary"],
    queryFn: () => entity.entities.DiaryEntry.list("-date"),
  });

  const createMutation = useMutation({
    mutationFn: (data) => entity.entities.DiaryEntry.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diary"] });
      setShowForm(false);
      setEditingEntry(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => entity.entities.DiaryEntry.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diary"] });
      setShowForm(false);
      setEditingEntry(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => entity.entities.DiaryEntry.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diary"] });
    },
  });

  const handleSubmit = (data) => {
    if (editingEntry) {
      updateMutation.mutate({ id: editingEntry.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (entry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const filteredEntries =
    moodFilter === "all" ? entries : entries.filter((e) => e.mood === moodFilter);

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">다이어리</h1>
            <p className="text-gray-600">소중한 순간들을 기록하세요</p>
          </div>
          <Button
            onClick={() => {
              setEditingEntry(null);
              setShowForm(!showForm);
            }}
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />새 일기 작성
          </Button>
        </div>

        <AnimatePresence>
          {showForm && (
            <DiaryForm
              entry={editingEntry}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingEntry(null);
              }}
            />
          )}
        </AnimatePresence>

        <DiaryFilters currentFilter={moodFilter} onFilterChange={setMoodFilter} />

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-gray-100 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : filteredEntries.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredEntries.map((entry, index) => (
              <DiaryCard
                key={entry.id}
                entry={entry}
                index={index}
                onEdit={handleEdit}
                onDelete={(id) => deleteMutation.mutate(id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">아직 일기가 없습니다</p>
          </div>
        )}
      </div>
    </div>
  );
}
