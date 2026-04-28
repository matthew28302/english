# Task 2-b: Grammar Content for Stages 3 and 4

## Agent: Content Developer

## Summary
Created grammar content data for Stages 3 (B1-B2) and 4 (B2-C1) of the English grammar learning website, including TypeScript types and comprehensive lesson content with examples, key points, and quiz questions.

## Files Created
1. `src/lib/grammar-types.ts` — TypeScript interfaces (Example, SubTopic, QuizQuestion, Lesson, Stage)
2. `src/lib/grammar-stage3.ts` — Stage 3 content (8 lessons, rose color, B1-B2)
3. `src/lib/grammar-stage4.ts` — Stage 4 content (7 lessons, violet color, B2-C1)

## Stage 3 Details (8 Lessons)
- L1: Câu bị động (4 subtopics)
- L2: Câu tường thuật (5 subtopics)
- L3: Mệnh đề quan hệ (4 subtopics)
- L4: Rút gọn mệnh đề quan hệ (3 subtopics)
- L5: Câu điều kiện nâng cao (2 subtopics)
- L6: Đảo ngữ trong câu điều kiện (2 subtopics)
- L7: Trạng từ nâng cao (3 subtopics)
- L8: Cụm động từ (3 subtopics)

## Stage 4 Details (7 Lessons)
- L1: Động từ khuyết thiếu ở quá khứ (6 subtopics)
- L2: Mệnh đề danh từ (3 subtopics)
- L3: Câu giả định và cấu trúc đặc biệt (4 subtopics)
- L4: Đảo ngữ nâng cao (4 subtopics)
- L5: Câu chẻ (3 subtopics)
- L6: Cấu trúc song song (3 subtopics)
- L7: Dấu câu nâng cao (4 subtopics)

## Validation
- All subtopics have 3+ examples with english + vietnamese
- All lessons have exactly 4 quiz questions with 4 options each
- All quiz correctIndex values are valid (0-3)
- Lint passed with no errors
