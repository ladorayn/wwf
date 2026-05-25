import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, TouchableOpacity, View, ActivityIndicator, RefreshControl } from 'react-native';
import { GlobalStyles, HomeStyles } from '@/constant/styles';
import { IconInfo } from '@/components/IconInfo';
import { Colors } from '@/constant/colors';
import { RelativePathString, router } from 'expo-router';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Header } from '@/components/Header';
import { HeaderStat } from '@/components/HeaderStat';
import { useDashboardStats } from '@/lib/hooks/useWaste';
import { useMe } from '@/lib/hooks/useAuth';
import { useState } from 'react';

export default function Home() {
  const [refreshing, setRefreshing] = useState(false);

  // Fetch dashboard statistics
  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useDashboardStats();

  // Fetch user profile with TPS3R data
  const { data: userData, refetch: refetchUser } = useMe();

  // Pull to refresh handler
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await Promise.all([refetchStats(), refetchUser()]);
    } finally {
      setRefreshing(false);
    }
  };
  const menus = [
    {
      path: '/(base)/record',
      name: 'Input Data Harian',
      desc: 'Catat sampah masuk hari ini',
      icon: 'line-chart',
    },
    {
      path: '/(record)/vehicle',
      name: 'Data Kendaraan',
      desc: 'Input kendaraan pickup',
      icon: 'car',
    },
    {
      path: '/(base)/history',
      name: 'Riwayat Input',
      desc: 'Lihat data yang sudah diinput',
      icon: 'history',
    },
    {
      path: '/(record)/report',
      name: 'Laporan',
      desc: 'Statistik dan grafik data',
      icon: 'bar-chart',
    },
  ];

  const handleDirectPage = (url: RelativePathString) => {
    router.push(url);
  };

  // Format weight for display
  const formatWeight = (weight: number) => {
    const formatValue = (value: number, unit: string) => `${Number(value.toFixed(1))}${unit}`;
    if (weight >= 1000) {
      return formatValue(weight / 1000, 'T');
    }
    return formatValue(weight, 'kg');
  };

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar style="dark" translucent />
      <Header
        branch={userData?.tps3r?.account?.account_name || 'TPS3R'}
        name={userData?.name || 'Pengguna'}
      />
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.green]}
            tintColor={Colors.green}
          />
        }>
        <View style={[GlobalStyles.header, { marginTop: 15 }]}>
          <View
            style={[
              HomeStyles.info,
              {
                backgroundColor:
                  stats?.today_count && stats.today_count > 0 ? Colors.teal : Colors.orange,
                borderColor:
                  stats?.today_count && stats.today_count > 0 ? Colors.teal : Colors.orange,
              },
            ]}>
            <View style={HomeStyles.infoText}>
              <View style={[GlobalStyles.flexRow, { gap: 12 }]}>
                <IconInfo
                  icon={stats?.today_count && stats.today_count > 0 ? 'check-circle' : 'clock-o'}
                  size={45}
                  backgroundColor={
                    stats?.today_count && stats.today_count > 0
                      ? Colors.opacity
                      : Colors.orangeLight
                  }
                  rounded
                />
                <View>
                  <Text style={[GlobalStyles.fontBold, { color: Colors.white, fontSize: 16 }]}>
                    {stats?.today_count && stats.today_count > 0
                      ? 'Input Hari Ini'
                      : 'Pengingat Input Harian'}
                  </Text>
                  <Text
                    style={[GlobalStyles.fontRegular, { color: Colors.grayLight, fontSize: 12 }]}>
                    {stats?.today_count && stats.today_count > 0
                      ? `Anda hari ini sudah memasukkan ${stats.today_count} input sampah`
                      : 'Jangan lupa input data sampah hari ini'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          {statsLoading ? (
            <ActivityIndicator size="small" color={Colors.white} style={{ marginTop: 15 }} />
          ) : (
            <HeaderStat total={stats?.total_weight || '0'} />
          )}
        </View>
        <View style={GlobalStyles.content}>
          {/* MENU */}
          <Text style={GlobalStyles.fontTitle}>Menu Utama</Text>

          {statsLoading ? (
            <ActivityIndicator size="large" color={Colors.green} style={{ marginVertical: 20 }} />
          ) : (
            <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
              <View style={HomeStyles.progressSection}>
                <Text style={HomeStyles.progressLabel}>
                  {stats?.today_weight ? formatWeight(stats.today_weight) : '0'}
                </Text>
                <Text style={HomeStyles.progressValue}>HARI INI</Text>
              </View>
              <View style={HomeStyles.progressSection}>
                <Text style={HomeStyles.progressLabel}>
                  {stats?.week_weight ? formatWeight(stats.week_weight) : '0'}
                </Text>
                <Text style={HomeStyles.progressValue}>MINGGU INI</Text>
              </View>
              <View style={HomeStyles.progressSection}>
                <Text style={HomeStyles.progressLabel}>
                  {stats?.total_weight ? formatWeight(stats.total_weight) : '0'}
                </Text>
                <Text style={HomeStyles.progressValue}>TOTAL</Text>
              </View>
            </View>
          )}

          <View style={HomeStyles.menuList}>
            {menus.map((item, key) => (
              <TouchableOpacity
                style={HomeStyles.menuCard}
                key={key}
                onPress={() => handleDirectPage(item.path as RelativePathString)}>
                <IconInfo icon={item.icon} backgroundColor={Colors.opacity} />
                <Text style={HomeStyles.menuTitle}>{item.name}</Text>
                <Text style={HomeStyles.menuDesc}>{item.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
