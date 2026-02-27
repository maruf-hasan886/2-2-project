export interface DueRecord {
  id: number;
  studentId: string;
  description: string;
  amount: number;
  paid: boolean;
  createdAt: string;
}

const STORAGE_KEY = "hallhub_dues";

function loadAll(): DueRecord[] {
  const json = localStorage.getItem(STORAGE_KEY);
  if (!json) return [];
  try {
    return JSON.parse(json) as DueRecord[];
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

function saveAll(records: DueRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function getAllDues(): DueRecord[] {
  return loadAll();
}

export function getDuesByStudent(studentId: string): DueRecord[] {
  return loadAll().filter((r) => r.studentId === studentId);
}

export function addDue(
  studentId: string,
  amount: number,
  description: string
): DueRecord {
  const records = loadAll();
  const newRecord: DueRecord = {
    id: records.length > 0 ? records[records.length - 1].id + 1 : 1,
    studentId,
    description,
    amount,
    paid: false,
    createdAt: new Date().toISOString(),
  };
  records.push(newRecord);
  saveAll(records);
  return newRecord;
}

export function markAsPaid(id: number): void {
  const records = loadAll();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return;
  records[idx].paid = true;
  saveAll(records);
}

export function deleteDue(id: number): void {
  const records = loadAll().filter((r) => r.id !== id);
  saveAll(records);
}
