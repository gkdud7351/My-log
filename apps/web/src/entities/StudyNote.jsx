// src/schemas/studyNote.schema.jsx
const studyNoteSchema = {
  name: "StudyNote",
  type: "object",
  properties: {
    title: { type: "string", description: "노트 제목" },
    content: { type: "string", description: "학습 내용" },
    category: {
      type: "string",
      enum: ["frontend", "backend", "database", "devops", "algorithms", "design", "other"],
      description: "학습 카테고리",
    },
    tags: {
      type: "array",
      items: { type: "string" },
      description: "태그",
    },
    difficulty: {
      type: "string",
      enum: ["beginner", "intermediate", "advanced"],
      description: "난이도",
    },
    date: { type: "string", format: "date", description: "학습 날짜" },
  },
  required: ["title", "content", "category", "date"],
};

export default studyNoteSchema;
