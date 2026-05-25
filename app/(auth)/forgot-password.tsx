import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView, KeyboardToolbar } from 'react-native-keyboard-controller';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { GlobalStyles, LoginStyles } from '@/constant/styles';
import { Colors } from '@/constant/colors';
import { useState } from 'react';
import { Button } from '@/components/Button';
import { Icon } from '../../components/Icon';
import { router } from 'expo-router';
import { IconInfo } from '@/components/IconInfo';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleSubmit = async () => {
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
            <IconInfo icon="key" size={70} rounded />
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
              Reset Password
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
              Masukkan email Anda untuk mendapatkan link reset password
            </Text>
          </View>
        </View>
        <View style={GlobalStyles.content}>
          <View style={LoginStyles.formContentCard}>
            <Text style={[GlobalStyles.fontTitle, { textAlign: 'center', color: Colors.green }]}>
              Lupa Password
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
              Masukkan alamat email yang terdaftar untuk mendapatkan link reset password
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

            <Button title="Kirim Link Reset" variant="primary" onPress={handleSubmit} />
            <View
              style={[
                GlobalStyles.flexCenter,
                {
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: 15,
                },
              ]}>
              <TouchableOpacity onPress={handleSubmit} style={GlobalStyles.flexRow}>
                <Icon name="arrow-left" size={14} color={Colors.green} />
                <Text style={[GlobalStyles.fontBold, { color: Colors.green }]}>
                  Kembali ke Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
      <KeyboardToolbar />
    </SafeAreaView>
  );
}
