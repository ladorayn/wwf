import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { View } from 'react-native';
import { GlobalStyles } from '@/constant/styles';

export default function EditProfile() {
  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar style="dark" translucent />

      <View style={GlobalStyles.header}></View>
      <KeyboardAwareScrollView bottomOffset={62} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={GlobalStyles.content}></View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
