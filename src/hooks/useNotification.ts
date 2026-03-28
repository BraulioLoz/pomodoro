import { useCallback, useRef } from 'react';
import { publicAsset } from '../utils/publicAsset';

export function useNotification() {
  const permissionRef = useRef<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'denied'
  );

  const requestPermission = useCallback(async () => {
    if (typeof Notification === 'undefined') return;
    if (permissionRef.current === 'default') {
      const result = await Notification.requestPermission();
      permissionRef.current = result;
    }
  }, []);

  const notify = useCallback((title: string, body: string) => {
    if (typeof Notification === 'undefined') return;
    if (permissionRef.current === 'granted') {
      new Notification(title, { body, icon: publicAsset('raton_estudiando/image.png') });
    }
  }, []);

  return { requestPermission, notify };
}
