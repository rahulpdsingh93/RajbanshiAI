import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'rajbanshi_ai_db';
const STORE_NAME = 'chat_history';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  syncStatus: 'synced' | 'pending';
}

export const getDB = async (): Promise<IDBPDatabase> => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    },
  });
};

export const saveMessage = async (message: ChatMessage) => {
  const db = await getDB();
  await db.put(STORE_NAME, message);
};

export const getAllMessages = async (): Promise<ChatMessage[]> => {
  const db = await getDB();
  return db.getAll(STORE_NAME);
};

export const clearMessages = async () => {
  const db = await getDB();
  await db.clear(STORE_NAME);
};
