import { lessonsPart1 } from './lessonsPart1';
import { lessonsPart2 } from './lessonsPart2';
import { modules } from './modules';

export const lessonsById = {
  ...lessonsPart1,
  ...lessonsPart2,
};

export const allLessons = modules.flatMap((mod) =>
  mod.lessonIds.map((id) => lessonsById[id]).filter(Boolean)
);

export function getModuleById(moduleId) {
  return modules.find((m) => m.id === moduleId) || null;
}

export function getLessonsForModule(moduleId) {
  const mod = getModuleById(moduleId);
  if (!mod) return [];
  return mod.lessonIds.map((id) => lessonsById[id]).filter(Boolean);
}
