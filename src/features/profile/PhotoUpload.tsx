import { useRef, useCallback } from 'react';
import { idb } from '../../services/idb';
import { useAuthStore } from '../../context/authStore';
import styles from './PhotoUpload.module.css';

interface PhotoUploadProps {
  photoUrl: string | null;
  onPhotoChange: (base64: string | null) => void;
}

export default function PhotoUpload({ photoUrl, onPhotoChange }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const user = useAuthStore(s => s.user);

  const compressImage = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 512;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas not supported'));
          return;
        }
        const scale = Math.min(size / img.width, size / img.height);
        const x = (size - img.width * scale) / 2;
        const y = (size - img.height * scale) / 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        resolve(canvas.toDataURL('image/webp', 0.8));
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  }, []);

  const handleFile = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file);
      onPhotoChange(compressed);
      if (user) {
        await idb.savePhoto(user.email, compressed);
      }
    } catch {
      // silently fail
    }
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }, [compressImage, onPhotoChange, user]);

  const handleRemove = useCallback(async () => {
    onPhotoChange(null);
    if (user) {
      await idb.deletePhoto(user.email);
    }
  }, [onPhotoChange, user]);

  return (
    <div className={styles.container}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className={styles.input}
        id="photo-upload"
      />
      <label htmlFor="photo-upload" className={styles.uploadLabel}>
        <div className={styles.preview}>
          {photoUrl ? (
            <img src={photoUrl} alt="Foto de perfil" className={styles.image} />
          ) : (
            <div className={styles.placeholder}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          )}
          <div className={styles.overlay}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>
        </div>
      </label>
      {photoUrl && (
        <button type="button" className={styles.removeBtn} onClick={handleRemove}>
          Remover foto
        </button>
      )}
    </div>
  );
}
