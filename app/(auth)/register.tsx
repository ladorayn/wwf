import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { GlobalStyles, LoginStyles } from '@/constant/styles';
import { Colors } from '@/constant/colors';
import { useState } from 'react';
import { Button } from '@/components/Button';
import { Icon } from '../../components/Icon';
import { router } from 'expo-router';
import { IconInfo } from '@/components/IconInfo';
import { useRegister } from '@/lib/hooks/useAuth';
import { useProvinces, useRegencies } from '@/lib/hooks/useRegions';
import { SearchableModal } from '@/components/SearchableModal';
import { formatErrorMessage } from '@/lib/utils/errorHandler';
import type { Province, Regency } from '@/lib/types/api';

export default function Register() {
  const [name, setName] = useState('');
  const [tps3rName, setTps3rName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [provinceId, setProvinceId] = useState<number | ''>('');
  const [provinceName, setProvinceName] = useState('');
  const [regencyId, setRegencyId] = useState<number | ''>('');
  const [regencyName, setRegencyName] = useState('');
  const [address, setAddress] = useState('');
  const [secure, setSecure] = useState(true);
  const [secureConfirm, setSecureConfirm] = useState(true);
  const [showProvinceModal, setShowProvinceModal] = useState(false);
  const [showRegencyModal, setShowRegencyModal] = useState(false);

  const registerMutation = useRegister();
  const { data: provinces, isLoading: provincesLoading } = useProvinces();
  const { data: regencies, isLoading: regenciesLoading } = useRegencies(provinceId);

  const handleSubmit = async () => {
    if (!name || !tps3rName || !email || !password || !passwordConfirmation) {
      Alert.alert('Error', 'Semua field harus diisi');
      return;
    }

    if (password !== passwordConfirmation) {
      Alert.alert('Error', 'Password dan konfirmasi password tidak sama');
      return;
    }

    registerMutation.mutate(
      {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
        tps3r_name: tps3rName,
        province_id: provinceId,
        regency_id: regencyId,
        address,
      },
      {
        onSuccess: (response) => {
          Alert.alert(
            'Registrasi Berhasil!',
            response.message ||
              'Akun Anda akan diaktifkan setelah verifikasi oleh administrator. Silakan login setelah akun diaktifkan.',
            [
              {
                text: 'OK',
                onPress: () => router.replace('/(auth)/login'),
              },
            ]
          );
        },
        onError: (error: any) => {
          Alert.alert('Registrasi Gagal', formatErrorMessage(error));
        },
      }
    );
  };

  const handleLogin = () => {
    router.push('/(auth)/login');
  };

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar style="dark" translucent />

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}>
        <View style={GlobalStyles.header}>
          <View
            style={[
              GlobalStyles.flexCenter,
              { flexDirection: 'column', alignItems: 'center', paddingVertical: 50 },
            ]}>
            <IconInfo icon="recycle" size={70} rounded />
            <Text
              style={[
                GlobalStyles.fontTitle,
                {
                  textAlign: 'center',
                  marginTop: 15,
                  color: Colors.white,
                  fontFamily: 'Poppins-Bold',
                },
              ]}>
              TPS3R AKSI
            </Text>
            <Text
              style={[
                {
                  color: Colors.white,
                  fontSize: 16,
                  textAlign: 'center',
                  marginBottom: 10,
                  fontFamily: 'Poppins-Regular',
                },
              ]}>
              Registrasi Admin
            </Text>
            <Text
              style={[
                {
                  color: Colors.gray,
                  textAlign: 'center',
                  marginBottom: 10,
                  fontFamily: 'Poppins-Regular',
                },
              ]}>
              Daftar untuk mengelola data sampah dan monitoring TPS3R
            </Text>
          </View>
        </View>
        <View style={GlobalStyles.content}>
          <View style={LoginStyles.formContentCard}>
            <Text style={[GlobalStyles.fontTitle, { textAlign: 'center', color: Colors.green }]}>
              Masuk Admin
            </Text>
            <Text
              style={[
                {
                  color: Colors.grayDark,
                  textAlign: 'center',
                  marginBottom: 16,
                  fontFamily: 'Poppins-Regular',
                },
              ]}>
              Silakan masukkan kredensial Anda
            </Text>

            <View style={GlobalStyles.formControl}>
              <View style={GlobalStyles.formField}>
                <Text style={GlobalStyles.formLabel}>Nama Lengkap</Text>

                <TextInput
                  placeholder="Masukan nama lengkap"
                  style={GlobalStyles.textInput}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>

            <View style={GlobalStyles.formControl}>
              <View style={GlobalStyles.formField}>
                <Text style={GlobalStyles.formLabel}>Nama TPS3R</Text>

                <TextInput
                  placeholder="Masukan nama TPS3R"
                  style={GlobalStyles.textInput}
                  value={tps3rName}
                  onChangeText={setTps3rName}
                />
              </View>
            </View>

            <View style={GlobalStyles.formControl}>
              <View style={GlobalStyles.formField}>
                <Text style={GlobalStyles.formLabel}>Email</Text>

                <TextInput
                  placeholder="Masukan email"
                  style={GlobalStyles.textInput}
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
            </View>

            <View style={GlobalStyles.formControl}>
              <View style={GlobalStyles.formField}>
                <Text style={GlobalStyles.formLabel}>Kata Sandi</Text>

                <TextInput
                  placeholder="Masukan kata sandi"
                  style={[GlobalStyles.textInput, { paddingRight: 40 }]}
                  secureTextEntry={secure}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setSecure(!secure)} style={GlobalStyles.formIcon}>
                  <Icon name={secure ? 'eye-slash' : ('eye' as any)} size={22} color="#888" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={GlobalStyles.formControl}>
              <View style={GlobalStyles.formField}>
                <Text style={GlobalStyles.formLabel}>Konfirmasi Kata Sandi</Text>

                <TextInput
                  placeholder="Konfirmasi kata sandi anda"
                  style={[GlobalStyles.textInput, { paddingRight: 40 }]}
                  secureTextEntry={secureConfirm}
                  value={passwordConfirmation}
                  onChangeText={setPasswordConfirmation}
                />
                <TouchableOpacity
                  onPress={() => setSecureConfirm(!secureConfirm)}
                  style={GlobalStyles.formIcon}>
                  <Icon
                    name={secureConfirm ? 'eye-slash' : ('eye' as any)}
                    size={22}
                    color="#888"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={GlobalStyles.formControl}>
              <View style={GlobalStyles.formField}>
                <Text style={GlobalStyles.formLabel}>Provinsi</Text>

                <TouchableOpacity
                  style={[
                    GlobalStyles.textInput,
                    {
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    },
                  ]}
                  onPress={() => setShowProvinceModal(true)}>
                  <Text
                    style={[
                      GlobalStyles.fontRegular,
                      { color: provinceName ? Colors.black : Colors.gray },
                    ]}>
                    {provinceName || 'Pilih Provinsi'}
                  </Text>
                  <Icon name="chevron-down" size={16} color={Colors.gray} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={GlobalStyles.formControl}>
              <View style={GlobalStyles.formField}>
                <Text style={GlobalStyles.formLabel}>Kabupaten/Kota</Text>

                <TouchableOpacity
                  style={[
                    GlobalStyles.textInput,
                    {
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      opacity: provinceId ? 1 : 0.5,
                    },
                  ]}
                  onPress={() => {
                    if (provinceId) {
                      setShowRegencyModal(true);
                    } else {
                      Alert.alert('Perhatian', 'Pilih provinsi terlebih dahulu');
                    }
                  }}
                  disabled={!provinceId}>
                  <Text
                    style={[
                      GlobalStyles.fontRegular,
                      { color: regencyName ? Colors.black : Colors.gray },
                    ]}>
                    {regencyName || 'Pilih Kabupaten/Kota'}
                  </Text>
                  <Icon name="chevron-down" size={16} color={Colors.gray} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={GlobalStyles.formControl}>
              <View style={GlobalStyles.formField}>
                <Text style={GlobalStyles.formLabel}>Alamat Lengkap</Text>

                <TextInput
                  placeholder="Masukan alamat lengkap"
                  style={GlobalStyles.textArea}
                  value={address}
                  onChangeText={setAddress}
                  multiline
                  numberOfLines={4}
                />
              </View>
            </View>

            <View
              style={[
                GlobalStyles.flexRow,
                GlobalStyles.flexCenter,
                { flexDirection: 'column', marginVertical: 13 },
              ]}>
              <Text style={[GlobalStyles.fontRegular, { textAlign: 'center' }]}>
                Dengan mendaftar Anda menyetujui
              </Text>
              <TouchableOpacity>
                <Text style={[GlobalStyles.fontBold, { color: Colors.greenLight }]}>
                  S&K dan Privasi Kami
                </Text>
              </TouchableOpacity>
            </View>

            <Button
              title={registerMutation.isPending ? 'Mendaftar...' : 'Daftar Langsung'}
              variant="primary"
              onPress={handleSubmit}
              disabled={registerMutation.isPending}
            />
            <View
              style={[
                GlobalStyles.flexCenter,
                {
                  flexDirection: 'column',
                  alignItems: 'center',
                  borderTopWidth: 1,
                  borderTopColor: '#e0e0e0',
                  marginTop: 15,
                },
              ]}>
              <Text
                style={[
                  GlobalStyles.formLabel,
                  { textAlign: 'center', marginTop: 12, marginBottom: 12 },
                ]}>
                Sudah memiliki akun?
              </Text>
              <TouchableOpacity onPress={handleLogin} style={GlobalStyles.flexRow}>
                <Text style={[GlobalStyles.fontBold, { color: Colors.green }]}>Masuk di sini</Text>
                <Icon name="arrow-right" size={14} color={Colors.green} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>

      {/* Province Modal */}
      <SearchableModal
        visible={showProvinceModal}
        title="Pilih Provinsi"
        data={provinces}
        isLoading={provincesLoading}
        searchPlaceholder="Cari provinsi..."
        onClose={() => setShowProvinceModal(false)}
        onSelect={(province: Province) => {
          setProvinceId(province.id);
          setProvinceName(province.name);
          setRegencyId('');
          setRegencyName('');
        }}
        renderItem={(province) => province.name}
        getKey={(province) => province.id}
        selectedValue={provinceId}
      />

      {/* Regency Modal */}
      <SearchableModal
        visible={showRegencyModal}
        title="Pilih Kabupaten/Kota"
        data={regencies}
        isLoading={regenciesLoading}
        searchPlaceholder="Cari kabupaten/kota..."
        onClose={() => setShowRegencyModal(false)}
        onSelect={(regency: Regency) => {
          setRegencyId(regency.id);
          setRegencyName(regency.name);
        }}
        renderItem={(regency) => regency.name}
        getKey={(regency) => regency.id}
        selectedValue={regencyId}
      />
    </SafeAreaView>
  );
}
