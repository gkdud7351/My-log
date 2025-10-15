// src/schemas/transaction.schema.jsx
const transactionSchema = {
  name: "Transaction",
  type: "object",
  properties: {
    type: {
      type: "string",
      enum: ["income", "expense"],
      description: "수입 또는 지출",
    },
    amount: { type: "number", description: "금액" },
    category: { type: "string", description: "카테고리" },
    description: { type: "string", description: "설명" },
    date: { type: "string", format: "date", description: "거래 날짜" },
  },
  required: ["type", "amount", "category", "date"],
};

export default transactionSchema;
