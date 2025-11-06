import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

export function generateId(prefix: string): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 15);
  return `${prefix}_${timestamp}${random}`;
}

export async function readData<T>(filename: string): Promise<T[]> {
  try {
    const filePath = path.join(DATA_DIR, filename);
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
}

export async function writeData<T>(filename: string, data: T[]): Promise<void> {
  try {
    const filePath = path.join(DATA_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    throw error;
  }
}

export async function findById<T extends { id: string }>(
  filename: string,
  id: string
): Promise<T | null> {
  const items = await readData<T>(filename);
  return items.find(item => item.id === id) || null;
}

export async function findByField<T>(
  filename: string,
  field: keyof T,
  value: any
): Promise<T | null> {
  const items = await readData<T>(filename);
  return items.find(item => item[field] === value) || null;
}

export async function filterByField<T>(
  filename: string,
  field: keyof T,
  value: any
): Promise<T[]> {
  const items = await readData<T>(filename);
  return items.filter(item => item[field] === value);
}

export async function updateById<T extends { id: string }>(
  filename: string,
  id: string,
  updates: Partial<T>
): Promise<T | null> {
  const items = await readData<T>(filename);
  const index = items.findIndex(item => item.id === id);
  
  if (index === -1) return null;
  
  items[index] = { ...items[index], ...updates };
  await writeData(filename, items);
  
  return items[index];
}

export async function create<T extends { id: string }>(
  filename: string,
  item: T
): Promise<T> {
  const items = await readData<T>(filename);
  items.push(item);
  await writeData(filename, items);
  return item;
}

export async function deleteById<T extends { id: string }>(
  filename: string,
  id: string
): Promise<boolean> {
  const items = await readData<T>(filename);
  const filteredItems = items.filter(item => item.id !== id);
  
  if (filteredItems.length === items.length) return false;
  
  await writeData(filename, filteredItems);
  return true;
}
