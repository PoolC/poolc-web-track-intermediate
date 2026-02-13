/**
 * ===========================================
 * Chapter 5: Jest Test Setup
 * ===========================================
 *
 * 이 파일은 모든 테스트 실행 전/후에 자동으로 실행됩니다.
 * 테스트는 docker-compose.test.yml로 생성된 격리된 PostgreSQL 컨테이너를 사용합니다.
 *
 * 테스트 실행 방법:
 *   npm run test:ci          # 전체 자동화 (DB 시작 → 테스트 → DB 종료)
 *   npm run test:db:up       # 테스트 DB만 시작 (개발 중)
 *   npm run test:db:down     # 테스트 DB 종료
 *
 * 개발 중 권장 워크플로우:
 *   1. npm run test:db:up      # 테스트 DB 시작
 *   2. npm run test:db:migrate # 마이그레이션 적용
 *   3. npm run test:watch      # watch 모드로 개발
 *   4. npm run test:db:down    # 작업 완료 후 정리
 */

import { config } from "dotenv";
import { prisma } from "../src/lib/prisma.js";

// .env.test 파일 로드 (포트 5433의 격리된 테스트 DB 사용)
config({ path: ".env.test" });

beforeAll(async () => {
  await prisma.$connect();
});

// 각 테스트 전에 데이터 정리 (테스트 격리)
// 외래 키 제약 조건 때문에 자식 테이블(todo)을 먼저 삭제
beforeEach(async () => {
  await prisma.todo.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});
