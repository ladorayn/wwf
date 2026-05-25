import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { TextInput, View } from 'react-native';
import { HeaderBack } from '@/components/Header';
import { GlobalStyles } from '@/constant/styles';
import NotificationCard from '@/components/CardNotification';

const notifications = [
  {
    id: 1,
    title: 'Pengisian data sampah berhasil di kirim',
    isRead: false,
    time: '5 menit yang lalu',
  },
  {
    id: 2,
    title: 'Pengisian data sampah berhasil di kirim',
    isRead: true,
    time: 'Kemarin',
  },
  {
    id: 3,
    title: 'Pengisian data sampah berhasil di kirim',
    isRead: false,
    time: 'Kemarin',
  },
];

export default function Notification() {
  const [query, setQuery] = useState('');

  const filteredNotifications = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return notifications;
    }

    return notifications.filter((item) => item.title.toLowerCase().includes(trimmed));
  }, [query]);

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar style="dark" translucent />
      <HeaderBack title="Notifikasi" />

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingVertical: 24 }}>
        <View style={GlobalStyles.content}>
          <TextInput
            placeholder="Cari notifikasi"
            style={GlobalStyles.textInput}
            value={query}
            onChangeText={setQuery}
          />

          {filteredNotifications.map((notif) => (
            <NotificationCard
              key={notif.id}
              title={notif.title}
              time={notif.time}
              isRead={notif.isRead}
              onCallPress={() => {}}
            />
          ))}
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
