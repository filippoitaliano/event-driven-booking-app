// Simulazione AsyncStorage per ambiente non-React-Native (test/web)
// In produzione, sostituire con @react-native-async-storage/async-storage

const storage = new Map<string, string>();

const AsyncStorageMock = {
  async getItem(key: string): Promise<string | null> {
    return storage.get(key) ?? null;
  },

  async setItem(key: string, value: string): Promise<void> {
    storage.set(key, value);
  },

  async removeItem(key: string): Promise<void> {
    storage.delete(key);
  },

  async clear(): Promise<void> {
    storage.clear();
  },

  async getAllKeys(): Promise<string[]> {
    return Array.from(storage.keys());
  },

  async multiGet(keys: string[]): Promise<[string, string | null][]> {
    return keys.map((key) => [key, storage.get(key) ?? null]);
  },

  async multiSet(keyValuePairs: [string, string][]): Promise<void> {
    keyValuePairs.forEach(([key, value]) => storage.set(key, value));
  },

  async multiRemove(keys: string[]): Promise<void> {
    keys.forEach((key) => storage.delete(key));
  },
};

export { AsyncStorageMock };
