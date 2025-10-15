// eslint.config.mjs
import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import prettier from "eslint-config-prettier";

export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/dist/**",
      "**/build/**",
      "apps/api/.next/**",
      "apps/web/dist/**",
    ],
  },

  js.configs.recommended,

  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.browser,
        module: "readonly",
        process: "readonly",
      },
    },
    plugins: { react },
    settings: { react: { version: "detect" } },
    rules: {
      // JSX에서 사용된 변수(컴포넌트/아이콘 등)를 "사용됨"으로 표시
      "react/jsx-uses-vars": "error",

      // 새 JSX 자동 런타임 사용 시 필요 없음
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off",

      // no-unused-vars는 보수적으로 유지하되, 흔한 패턴 예외 허용
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
    },
  },

  // prettier와 충돌 규칙 끔
  prettier,
];
