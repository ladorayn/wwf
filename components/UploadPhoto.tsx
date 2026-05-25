import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Icon } from './Icon';
import { Colors } from '@/constant/colors';
import { GlobalStyles } from '@/constant/styles';

type UploadPhotoProps = {
  value?: string | null; // URL atau base64
  onChange: (uri: string | null) => void;
};

export const UploadPhoto = ({ value, onChange }: UploadPhotoProps) => {
  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      base64: false,
    });

    if (!result.canceled) {
      onChange(result.assets[0].uri);
    }
  };

  const handleTakePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      base64: false,
    });

    if (!result.canceled) {
      onChange(result.assets[0].uri);
    }
  };

  const handlePress = () => {
    Alert.alert('Pilih Sumber Foto', 'Ambil foto baru atau pilih dari galeri', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Ambil Foto', onPress: handleTakePhoto },
      { text: 'Pilih dari Galeri', onPress: handlePickImage },
    ]);
  };

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={handlePress} style={styles.container}>
      {value ? (
        <Image source={{ uri: value }} style={styles.preview} />
      ) : (
        <View style={styles.inner}>
          <View style={styles.iconWrapper}>
            <Icon name="camera" size={22} color={Colors.grayDark} />
          </View>
          <Text style={[styles.title, GlobalStyles.fontSemiBold]}>Ambil atau Upload Foto</Text>
          <Text style={[styles.subtitle, GlobalStyles.fontRegular]}>
            Format: JPG, PNG (Max 5MB)
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1.5,
    borderColor: '#D9D9D9',
    borderStyle: 'dashed',
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
    marginBottom: 20,
  },
  inner: {
    alignItems: 'center',
  },
  iconWrapper: {
    backgroundColor: '#ECEEEF',
    padding: 16,
    borderRadius: 50,
    marginBottom: 12,
  },
  title: {
    fontSize: 14,
    color: Colors.grayDark,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.grayLight,
    marginTop: 2,
  },
  preview: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    resizeMode: 'cover',
  },
});
