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
import { useLogin } from '@/lib/hooks/useAuth';
import { formatErrorMessage } from '@/lib/utils/errorHandler';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);

  const loginMutation = useLogin();

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan password harus diisi');
      return;
    }

    loginMutation.mutate(
      { email, password },
      {
        onError: (error: any) => {
          Alert.alert('Login Gagal', formatErrorMessage(error));
        },
      }
    );
  };

  const handleRegister = () => {
    router.push('/(auth)/register');
  };

  const handleForgotPassword = () => {
    router.push('/(auth)/forgot-password');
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
              Dashboard Admin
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
              Sistem informasi untuk pengelolaan data sampah dan monitoring TPS3R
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

            <View
              style={[
                GlobalStyles.flexRow,
                { justifyContent: 'flex-end', marginBottom: 16, marginTop: 10 },
              ]}>
              <TouchableOpacity onPress={handleForgotPassword}>
                <Text style={[GlobalStyles.fontSemiBold, { color: Colors.green }]}>
                  Lupa Password?
                </Text>
              </TouchableOpacity>
            </View>

            <Button
              title={loginMutation.isPending ? 'Logging in...' : 'Login'}
              variant="primary"
              onPress={handleSubmit}
              disabled={loginMutation.isPending}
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
                  GlobalStyles.fontMedium,
                  { textAlign: 'center', marginTop: 12, marginBottom: 12 },
                ]}>
                Belum memiliki akun admin?
              </Text>
              <TouchableOpacity onPress={handleRegister} style={[GlobalStyles.flexRow, { gap: 8 }]}>
                <Text style={[GlobalStyles.fontBold, { color: Colors.green }]}>Daftar di sini</Text>
                <Icon name="arrow-right" size={14} color={Colors.green} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
