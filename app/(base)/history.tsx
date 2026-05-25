import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { TextInput, View, Text } from 'react-native';
import { GlobalStyles, HomeStyles } from '@/constant/styles';
import { useMemo, useState } from 'react';
import { CardHistory } from '@/components/CardHistory';
import { HeaderHistory } from '@/components/Header';
import { Colors } from '@/constant/colors';

const hostory = [
  {
    id: 1,
    title: 'Plastik, Organik, Kertas',
    status: 0,
    date: 'Kam, 28 Jul',
    time: '09:30 WIB',
    total: '830 Kg',
  },
  {
    id: 1,
    title: 'Sampah Campuran',
    status: 1,
    date: 'Rab, 27 Jul',
    time: '09:30 WIB',
    total: '650 Kg',
  },
];

export default function History() {
  const [query, setQuery] = useState('');

  const filteredNotifications = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return hostory;
    }

    return hostory.filter((item) => item.title.toLowerCase().includes(trimmed));
  }, [query]);

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar style="dark" translucent />
      <HeaderHistory title="Riwayat Input" />

      <View style={[GlobalStyles.header, { marginTop: 15 }]}>
        <View
          style={[
            HomeStyles.info,
            { backgroundColor: Colors.greenBgLight, borderColor: Colors.greenBgLight },
          ]}>
          <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween, { paddingHorizontal: 20 }]}>
            <View>
              <Text
                style={[
                  GlobalStyles.fontBold,
                  { color: Colors.white, textAlign: 'center', fontSize: 18 },
                ]}>
                5
              </Text>
              <Text
                style={[
                  GlobalStyles.fontRegular,
                  { color: Colors.grayLight, textAlign: 'center', fontSize: 11 },
                ]}>
                Total Input
              </Text>
            </View>
            <View>
              <Text
                style={[
                  GlobalStyles.fontBold,
                  { color: Colors.white, textAlign: 'center', fontSize: 18 },
                ]}>
                6.0 Ton
              </Text>
              <Text
                style={[
                  GlobalStyles.fontRegular,
                  { color: Colors.grayLight, textAlign: 'center', fontSize: 11 },
                ]}>
                Total Berat
              </Text>
            </View>
            <View>
              <Text
                style={[
                  GlobalStyles.fontBold,
                  { color: Colors.white, textAlign: 'center', fontSize: 18 },
                ]}>
                0
              </Text>
              <Text
                style={[
                  GlobalStyles.fontRegular,
                  { color: Colors.grayLight, textAlign: 'center', fontSize: 11 },
                ]}>
                Bulan Ini
              </Text>
            </View>
          </View>
        </View>
      </View>
      <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={GlobalStyles.content}>
          <TextInput
            placeholder="Cari riwayat"
            style={GlobalStyles.textInput}
            value={query}
            onChangeText={setQuery}
          />
          {filteredNotifications.map((dt, i) => (
            <CardHistory
              key={i}
              title={dt.title}
              date={dt.date}
              time={dt.time}
              status={dt.status}
              total={dt.total}
            />
          ))}
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
