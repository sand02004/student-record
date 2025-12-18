import { StudentInterface } from "../types";
import { database, writeFile } from "../models";
import { UserModal } from "../models";
export const createUser = ({
  name,
  age,
  isActive,
}: {
  name: string;
  age: number;
  isActive: boolean;
}): StudentInterface => {
  const studentTable = JSON.parse(database());
  const index = studentTable?.students.length || 0;
  const newStudent = {
    id: (index + 1).toString(),
    name,
    age,
    isActive,
    createdAt: new Date(),
  };
  studentTable.students.push(newStudent);
  writeFile(studentTable);
  return newStudent;
};
export const getAllUser = (): StudentInterface[] => {
  const studentTable = JSON.parse(database());
  const students = studentTable["students"] as StudentInterface[];
  return students;
};
export const findUser = ({
  userId,
}: {
  userId: string;
}): StudentInterface | boolean => {
  const studentTable = JSON.parse(database());
  const students = studentTable["students"] as StudentInterface[];
  const studentIndex = students.findIndex((va) => va.id == userId);
  if (studentIndex === -1) {
    return false;
  }
  return students[studentIndex];
};
