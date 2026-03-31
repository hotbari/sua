import type { User } from "@/lib/types";

const names = [
  "김민수", "이서연", "박준호", "최유진", "정하늘", "강동현", "윤서영", "임재혁",
  "한미래", "조성민", "서지은", "신동욱", "오하영", "문준혁", "배수진", "류태현",
  "홍은지", "장민호", "권나연", "안재원", "이수빈", "김태양", "박서현", "정우진",
  "최다혜", "강승우", "윤지현", "임하늘", "한석준", "조윤아",
];

const roles: User["role"][] = ["super_admin", "admin", "operator", "viewer"];
const statuses: User["status"][] = ["active", "active", "active", "inactive"];
const orgs = ["네이버", "ADVoost", "미디어윈", "CJ ENM", "SK플래닛"];
const depts = ["광고운영팀", "매체관리팀", "콘텐츠팀", "영업팀", "기술지원팀"];

export const mockUsers: User[] = names.map((name, i) => ({
  id: `user-${String(i + 1).padStart(3, "0")}`,
  name,
  email: `${name.replace(/\s/g, "").toLowerCase()}${i}@example.com`,
  role: roles[i % roles.length],
  status: statuses[i % statuses.length],
  organization: orgs[i % orgs.length],
  department: depts[i % depts.length],
  phone: `010-${String(1000 + i).slice(0, 4)}-${String(5000 + i * 13).slice(0, 4)}`,
  lastLoginAt: new Date(2026, 2, 30 - (i % 14), 9 + (i % 8), i * 7 % 60).toISOString(),
  createdAt: new Date(2025, i % 12, (i % 28) + 1).toISOString(),
}));

export const currentUser: User = mockUsers[0];
