import { useState } from "react";
import { entity } from "@/entities/entity";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import StudyNoteForm from "../components/studynotes/StudyNoteForm";
import StudyNoteCard from "../components/studynotes/StudyNoteCard";
import StudyNoteFilters from "../components/studynotes/StudyNoteFilters";

export default function StudyNotes() {
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const queryClient = useQueryClient();

  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["studyNotes"],
    queryFn: () => entity.entities.StudyNote.list("-date"),
  });

  const createMutation = useMutation({
    mutationFn: (data) => entity.entities.StudyNote.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["studyNotes"] });
      setShowForm(false);
      setEditingNote(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => entity.entities.StudyNote.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["studyNotes"] });
      setShowForm(false);
      setEditingNote(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => entity.entities.StudyNote.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["studyNotes"] });
    },
  });

  const handleSubmit = (data) => {
    if (editingNote) {
      updateMutation.mutate({ id: editingNote.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const filteredNotes =
    categoryFilter === "all" ? notes : notes.filter((n) => n.category === categoryFilter);

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">학습 노트</h1>
            <p className="text-gray-600">공부한 내용을 정리하세요</p>
          </div>
          <Button
            onClick={() => {
              setEditingNote(null);
              setShowForm(!showForm);
            }}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />새 노트 작성
          </Button>
        </div>

        <AnimatePresence>
          {showForm && (
            <StudyNoteForm
              note={editingNote}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingNote(null);
              }}
            />
          )}
        </AnimatePresence>

        <StudyNoteFilters currentFilter={categoryFilter} onFilterChange={setCategoryFilter} />

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-gray-100 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : filteredNotes.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredNotes.map((note, index) => (
              <StudyNoteCard
                key={note.id}
                note={note}
                index={index}
                onEdit={handleEdit}
                onDelete={(id) => deleteMutation.mutate(id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">아직 노트가 없습니다</p>
          </div>
        )}
      </div>
    </div>
  );
}
