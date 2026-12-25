export interface ProductFile {
  id: string;
  assignmentId: string;
  name: string;
  size: number;
  mimeType: string;
  dataUrl: string;
  addedAt: string;
  builtIn?: boolean;
}

const DB_NAME = 'fairytale_portfolio_products_v1';
const STORE_NAME = 'product_files';
const DB_VERSION = 1;

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('Trình duyệt không hỗ trợ lưu trữ tệp nội bộ.'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('assignmentId', 'assignmentId', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Không thể mở kho lưu trữ tệp.'));
  });
}

export async function loadAllProductFiles(): Promise<Record<string, ProductFile[]>> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const grouped: Record<string, ProductFile[]> = {};
        const items = (req.result || []) as ProductFile[];
        for (const item of items) {
          if (!grouped[item.assignmentId]) grouped[item.assignmentId] = [];
          grouped[item.assignmentId].push(item);
        }
        resolve(grouped);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return {};
  }
}

export async function putProductFile(file: ProductFile): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(file);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Keep UI state working even if IndexedDB is blocked in private mode
  }
}

export async function removeProductFile(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore storage error
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Không thể đọc nội dung tệp.'));
      }
    };
    reader.onerror = () => reject(new Error('Không thể đọc tệp đã chọn.'));
    reader.readAsDataURL(file);
  });
}

export function dataUrlToBlobUrl(dataUrl: string): string {
  if (!dataUrl.startsWith('data:')) {
    return dataUrl;
  }
  try {
    const [header, base64] = dataUrl.split(',');
    const mimeMatch = header.match(/data:([^;]+);/);
    const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return URL.createObjectURL(new Blob([bytes], { type: mime }));
  } catch {
    return dataUrl;
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function isImageFile(file: ProductFile): boolean {
  return file.mimeType.startsWith('image/') || /\.(png|jpe?g|webp|gif|svg)$/i.test(file.name);
}

export function isPdfFile(file: ProductFile): boolean {
  return file.mimeType === 'application/pdf' || /\.pdf$/i.test(file.name);
}

export const MAX_SINGLE_FILE_BYTES = 12 * 1024 * 1024; // 12 MB
