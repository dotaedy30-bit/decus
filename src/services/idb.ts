import { openDB, type IDBPDatabase } from 'idb';

const DB_NAME = 'decus';
const DB_VERSION = 1;

interface DecusDB {
  profile: {
    key: string;
    value: { id: string; photo: string };
  };
}

let dbPromise: Promise<IDBPDatabase<DecusDB>> | null = null;

function getDB(): Promise<IDBPDatabase<DecusDB>> {
  if (!dbPromise) {
    dbPromise = openDB<DecusDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('profile')) {
          db.createObjectStore('profile', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

export const idb = {
  async savePhoto(userId: string, base64Data: string): Promise<void> {
    const db = await getDB();
    await db.put('profile', { id: userId, photo: base64Data });
  },

  async getPhoto(userId: string): Promise<string | null> {
    const db = await getDB();
    const result = await db.get('profile', userId);
    return result?.photo ?? null;
  },

  async deletePhoto(userId: string): Promise<void> {
    const db = await getDB();
    await db.delete('profile', userId);
  },

  async clearPhotos(): Promise<void> {
    const db = await getDB();
    await db.clear('profile');
  },
};
