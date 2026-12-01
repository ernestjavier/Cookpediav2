import { LocalNotifications } from '@capacitor/local-notifications';

// Status izin notifikasi dari sistem: 'granted' | 'denied' | 'prompt' | 'prompt-with-rationale'
export const getNotificationPermission = async () => {
  try {
    const { display } = await LocalNotifications.checkPermissions();
    return display;
  } catch {
    return 'denied';
  }
};

// Memunculkan pop up izin notifikasi dari Android (Android 13+).
// Jika user sudah menolak permanen, Android tidak menampilkan pop up lagi
// dan hasilnya langsung 'denied'.
export const requestNotificationPermission = async () => {
  const current = await getNotificationPermission();
  if (current === 'granted') return true;

  try {
    const { display } = await LocalNotifications.requestPermissions();
    return display === 'granted';
  } catch {
    return false;
  }
};
