import { scienceSubjects } from './scienceSubjects';
import { mathAndArtsSubjects } from './mathAndArtsSubjects';
import { pastPapersData, guessPapersData, defaultSchoolTasks } from './examResources';
import { SubjectData, SubjectId } from '../types';

export const allSubjects: SubjectData[] = [
  ...scienceSubjects,
  ...mathAndArtsSubjects,
];

export const getSubjectById = (id: SubjectId): SubjectData => {
  return allSubjects.find((s) => s.id === id) || allSubjects[0];
};

export { pastPapersData, guessPapersData, defaultSchoolTasks };
