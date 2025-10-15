// e.g. src/schemas/diaryEntry.schema.jsx
const diaryEntrySchema = {
  name: "DiaryEntry",
  type: "object",
  properties: {
    title: { type: "string", description: "일기 제목" },
    content: { type: "string", description: "일기 내용" },
    date: { type: "string", format: "date", description: "작성 날짜" },
    mood: {
      type: "string",
      enum: ["great", "good", "okay", "bad", "terrible"],
      description: "그날의 기분",
    },
    images: {
      type: "array",
      items: { type: "string" },
      description: "일기 사진들",
    },
    tags: {
      type: "array",
      items: { type: "string" },
      description: "태그",
    },
  },
  required: ["title", "content", "date"],
};

export default diaryEntrySchema;
