// e.g. src/schemas/project.schema.jsx
const projectSchema = {
  name: "Project",
  type: "object",
  properties: {
    title: { type: "string", description: "프로젝트 이름" },
    description: { type: "string", description: "프로젝트 설명" },
    tech_stack: {
      type: "array",
      items: { type: "string" },
      description: "사용 기술",
    },
    images: {
      type: "array",
      items: { type: "string" },
      description: "프로젝트 스크린샷",
    },
    github_url: { type: "string", description: "GitHub 링크" },
    demo_url: { type: "string", description: "데모 링크" },
    status: {
      type: "string",
      enum: ["planning", "in_progress", "completed", "on_hold"],
      description: "프로젝트 상태",
    },
    start_date: {
      type: "string",
      format: "date",
      description: "시작일",
    },
    end_date: {
      type: "string",
      format: "date",
      description: "종료일",
    },
  },
  required: ["title", "description", "status"],
};

export default projectSchema;
