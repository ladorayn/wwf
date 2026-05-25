import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { IconInfo } from '@/components/IconInfo';
import { Icon } from '../../components/Icon';
import { Colors } from '@/constant/colors';
import { GlobalStyles, HomeStyles, ProfileStyles } from '@/constant/styles';
import { useLogout, useAuth } from '@/lib/hooks/useAuth';
import { HeaderProfile } from '@/components/Header';
import { HeaderUser } from '@/components/HeaderUser';
import { router } from 'expo-router';
import { CardInfo } from '@/components/Cardinfo';
import { Button } from '@/components/Button';
import { useDashboardStats } from '@/lib/hooks/useWaste';
import { useState } from 'react';

export default function Profile() {
  const [deleteConfirmation, setDeleteConfirmation] = useState(false);
  const logoutMutation = useLogout();
  const { user } = useAuth();
  const { data: stats, isLoading: statsLoading } = useDashboardStats();

  const handleLogout = () => {
    Alert.alert('Konfirmasi Logout', 'Apakah Anda yakin ingin keluar?', [
      {
        text: 'Batal',
        style: 'cancel',
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          logoutMutation.mutate();
        },
      },
    ]);
  };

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
      <HeaderProfile title="Profil Admin" />
      <ScrollView style={{ flex: 1 }}>
        <View style={GlobalStyles.header}>
          <HeaderUser
            avatar=""
            name={user?.name || ''}
            branch={user?.tps3r_name || '-'}
            email={user?.email || ''}
            role={user?.role?.name || ''}
          />
        </View>
        <View style={GlobalStyles.content}>
          <View style={[GlobalStyles.flexRow, { gap: 15 }]}>
            <Icon name="user" color={Colors.green} size={20} />
            <Text style={[GlobalStyles.fontBold, { color: Colors.green, fontSize: 18 }]}>
              Informasi TPS3R
            </Text>
          </View>

          <CardInfo>
            <Text style={[GlobalStyles.fontSemiBold, { color: Colors.grayDark, fontSize: 10 }]}>
              ALAMAT LENGKAP
            </Text>
            <Text style={[GlobalStyles.fontSemiBold, { color: Colors.green }]}>
              {user?.address ?? '-'}
            </Text>
          </CardInfo>

          <CardInfo>
            <Text style={[GlobalStyles.fontSemiBold, { color: Colors.grayDark, fontSize: 10 }]}>
              PROVINSI
            </Text>
            <Text style={[GlobalStyles.fontSemiBold, { color: Colors.green }]}>
              {user?.province_id ?? '-'}
            </Text>
          </CardInfo>

          <CardInfo>
            <Text style={[GlobalStyles.fontSemiBold, { color: Colors.grayDark, fontSize: 10 }]}>
              KABUPATEN/KOTA
            </Text>
            <Text style={[GlobalStyles.fontSemiBold, { color: Colors.green }]}>
              {user?.regency_id ?? '-'}
            </Text>
          </CardInfo>

          <CardInfo>
            <Text style={[GlobalStyles.fontSemiBold, { color: Colors.grayDark, fontSize: 10 }]}>
              TANGGAL BERGABUNG
            </Text>
            <Text style={[GlobalStyles.fontSemiBold, { color: Colors.green }]}>
              {user?.created_at ?? '-'}
            </Text>
          </CardInfo>

          <CardInfo variant="warning">
            <View style={[GlobalStyles.flexRow, { gap: 10, marginBottom: 6 }]}>
              <Icon name="exclamation-triangle" color={Colors.orange} size={20} />
              <Text style={[GlobalStyles.fontBold, { color: Colors.orange, fontSize: 16 }]}>
                Akun Belum Terverifikasi
              </Text>
            </View>
            <Text style={[GlobalStyles.fontRegular, { color: Colors.orange, fontSize: 11 }]}>
              Verifikasi akun Anda untuk mendapatkan akses penuh ke semua fitur dan meningkatkan
              kredibilitas data.
            </Text>
            <Button
              title="Verifikasi Sekarang"
              icon="shield"
              variant="warning"
              style={{ width: 230, marginTop: 10 }}
            />
          </CardInfo>

          <View style={[GlobalStyles.flexRow, { gap: 8, marginTop: 15 }]}>
            <Icon name="bar-chart" color={Colors.green} size={20} />
            <Text style={[GlobalStyles.fontBold, { color: Colors.green, fontSize: 18 }]}>
              Statistik Aktivitas
            </Text>
          </View>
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

          <View style={[GlobalStyles.flexRow, { gap: 12, marginTop: 15 }]}>
            <Icon name="gear" color={Colors.green} size={20} />
            <Text style={[GlobalStyles.fontBold, { color: Colors.green, fontSize: 18 }]}>
              Aksi Cepat
            </Text>
          </View>
          <TouchableOpacity
            style={ProfileStyles.actionButton}
            onPress={() => router.push('/(user)/edit')}
            disabled={logoutMutation.isPending}>
            <View style={ProfileStyles.actionContent}>
              <IconInfo
                icon="edit"
                size={40}
                rounded
                iconColor={Colors.green}
                backgroundColor={Colors.grayLight}
              />
              <Text style={ProfileStyles.actionText}>Edit Profile</Text>
            </View>
            <Icon name="chevron-right" color={Colors.gray} size={14} />
          </TouchableOpacity>
          <TouchableOpacity
            style={ProfileStyles.actionButton}
            onPress={() => {}}
            disabled={logoutMutation.isPending}>
            <View style={ProfileStyles.actionContent}>
              <IconInfo
                icon="shield"
                size={40}
                rounded
                iconColor={Colors.green}
                backgroundColor={Colors.grayLight}
              />
              <Text style={ProfileStyles.actionText}>Verifikasi Akun</Text>
            </View>
            <Icon name="chevron-right" color={Colors.gray} size={14} />
          </TouchableOpacity>
          <TouchableOpacity
            style={ProfileStyles.actionButton}
            onPress={handleLogout}
            disabled={logoutMutation.isPending}>
            <View style={ProfileStyles.actionContent}>
              <IconInfo
                icon="arrow-right"
                size={40}
                rounded
                iconColor={Colors.green}
                backgroundColor={Colors.grayLight}
              />
              <Text style={ProfileStyles.actionText}>
                {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
              </Text>
            </View>
            <Icon name="chevron-right" color={Colors.gray} size={14} />
          </TouchableOpacity>

          <CardInfo variant="danger">
            <View style={[GlobalStyles.flexRow, { gap: 10, marginBottom: 6 }]}>
              <Icon name="exclamation-triangle" color={Colors.red} size={20} />
              <Text style={[GlobalStyles.fontBold, { color: Colors.red, fontSize: 16 }]}>
                Hapus Akun
              </Text>
            </View>
            <Button
              title="Hapus Akun"
              icon="trash"
              variant="danger"
              style={{ width: 180, marginTop: 10 }}
              onPress={() => setDeleteConfirmation(true)}
            />
          </CardInfo>

          <Modal
            animationType="slide"
            transparent={true}
            visible={deleteConfirmation}
            onRequestClose={() => setDeleteConfirmation(false)}>
            <View style={GlobalStyles.modalOverlay}>
              <View style={GlobalStyles.modalContent}>
                <Icon name="exclamation-triangle" color={Colors.red} size={80} />
                <Text style={[GlobalStyles.modalTitle, { marginTop: 20 }]}>Hapus Akun</Text>
                <Text style={GlobalStyles.modalText}>
                  Apakah Anda yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan dan
                  semua data akan hilang permanen.
                </Text>

                <View style={[GlobalStyles.flexRow, GlobalStyles.flexCenter, { marginTop: 20 }]}>
                  <Button
                    title="Tutup"
                    style={{ width: '45%' }}
                    variant="link"
                    onPress={() => setDeleteConfirmation(false)}
                  />
                  <Button
                    title="Hapus"
                    style={{ width: '45%' }}
                    variant="danger"
                    onPress={() => setDeleteConfirmation(false)}
                  />
                </View>
              </View>
            </View>
          </Modal>

          <Text
            style={[
              GlobalStyles.fontSemiBold,
              { textAlign: 'center', marginTop: 40, color: Colors.gray },
            ]}>
            TPS3R AKSI Mobile App
          </Text>
          <Text style={[GlobalStyles.fontSemiBold, { textAlign: 'center', color: Colors.gray }]}>
            Versi 1.0.0 - © 2025
          </Text>

          <View style={GlobalStyles.lastContent} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
