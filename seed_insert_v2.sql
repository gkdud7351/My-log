-- Regenerated SQL seed with NOT NULL safeguards
BEGIN;
INSERT INTO "Transaction" ("id", "title", "amount", "type", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded0f', '', 45000, 'expense', '2024-12-14T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "Transaction" ("id", "title", "amount", "type", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded10', '', 15000, 'expense', '2024-12-13T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "Transaction" ("id", "title", "amount", "type", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded11', '', 3500000, 'income', '2024-12-01T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "Transaction" ("id", "title", "amount", "type", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded12', '', 89000, 'expense', '2024-12-08T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "DiaryEntry" ("id", "title", "content", "mood", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded0d', '첫 번째 프로젝트 시작!', '오늘부터 새로운 프로젝트를 시작했다. React와 TypeScript를 사용하기로 했는데, 설레면서도 긴장된다. 팀원들과 첫 미팅을 했는데 모두 열정적이어서 좋았다.', 'great', '2024-12-15T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "DiaryEntry" ("id", "title", "content", "mood", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded0e', '카페에서의 작업', '동네 카페에서 코딩했다. 집중이 잘 되어서 많은 작업을 끝낼 수 있었다. 새로운 환경에서 작업하니 기분 전환도 되고 좋다.', 'good', '2024-12-10T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "Project" ("id", "title", "description", "status", "startDate", "endDate", "coverUrl", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded13', '개인 블로그 개발', 'Next.js와 Tailwind CSS를 사용한 개인 블로그 제작. Markdown 기반 포스팅 시스템과 댓글 기능 구현.', 'in_progress', '2024-11-01T00:00:00', NULL, NULL, '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "Project" ("id", "title", "description", "status", "startDate", "endDate", "coverUrl", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded14', 'Todo 앱', 'React와 Context API를 활용한 간단한 Todo 애플리케이션. 드래그 앤 드롭 기능 포함.', 'completed', '2024-09-15T00:00:00', '2024-10-01T00:00:00', NULL, '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "Project" ("id", "title", "description", "status", "startDate", "endDate", "coverUrl", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded15', '날씨 앱', 'OpenWeatherMap API를 사용한 날씨 정보 앱. 실시간 날씨와 5일 예보 제공.', 'planning', '2024-12-20T00:00:00', NULL, NULL, '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "StudyNote" ("id", "title", "content", "category", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded16', 'React Hooks 심화', 'useEffect의 클린업 함수에 대해 자세히 공부했다. 메모리 누수를 방지하기 위해 구독 해제나 타이머 정리가 중요하다는 것을 알았다.

예시:
useEffect(() => {
  const timer = setTimeout(() => {...}, 1000);
  return () => clearTimeout(timer);
}, []);', 'frontend', '2024-12-12T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "StudyNote" ("id", "title", "content", "category", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded17', '데이터베이스 인덱스', '데이터베이스에서 인덱스의 중요성과 동작 원리를 공부했다. B-Tree 인덱스가 가장 일반적으로 사용되며, 검색 성능을 크게 향상시킬 수 있다. 하지만 쓰기 작업에는 오버헤드가 있으므로 적절히 사용해야 한다.', 'database', '2024-12-08T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
INSERT INTO "StudyNote" ("id", "title", "content", "category", "date", "createdAt", "updatedAt") VALUES ('68ec5238e3764f65a2fded18', 'Git 브랜치 전략', 'Git Flow와 GitHub Flow에 대해 비교 학습했다. 프로젝트 규모에 따라 적절한 전략을 선택하는 것이 중요하다.

Git Flow: 복잡한 릴리스 프로세스에 적합
GitHub Flow: 지속적 배포에 적합', 'devops', '2024-12-05T00:00:00', '2025-10-14T08:24:55.767882', '2025-10-14T08:24:55.767882');
COMMIT;
