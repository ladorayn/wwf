import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constant/colors';
import { Icon } from './Icon';
import { router } from 'expo-router';
import { GlobalStyles } from '@/constant/styles';
import { IconInfo } from './IconInfo';
import Badge from './Badge';

type HeaderUserProps = {
  avatar: string;
  name: string;
  branch: string;
  email: string;
  role: string;
  isVerified?: boolean;
};

export function HeaderUser({
  avatar,
  name,
  branch,
  email,
  role,
  isVerified = false,
}: HeaderUserProps) {
  return (
    <View style={styles.container}>
      <View style={styles.rowBetween}>
        <IconInfo icon="user" rounded size={65} />
        <Text style={[styles.greeting, GlobalStyles.fontBold]}>{name}</Text>
        <Text style={[styles.title, GlobalStyles.fontSemiBold]}>{branch}</Text>
        <Text style={[styles.email, GlobalStyles.fontSemiBold]}>{email}</Text>
        <Text style={[styles.role, GlobalStyles.fontSemiBold]}>{role}</Text>
        <Badge
          variant={isVerified ? 'success' : 'warning'}
          label={isVerified ? 'Sudah Terverifikasi' : 'Belum Terverifikasi'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: Colors.greenBgLight,
    marginTop: 15,
    marginBottom: 5,
    borderRadius: 16,
  },
  rowFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  rowBetween: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 14,
    color: Colors.white,
    marginTop: 8,
  },
  title: {
    fontSize: 16,
    color: Colors.white,
  },
  name: {
    fontSize: 22,
    color: Colors.white,
  },
  role: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    width: 130,
    fontSize: 10,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 11,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.red,
    marginRight: 6,
  },
  email: {
    fontSize: 10,
    color: Colors.grayLight,
    marginBottom: 11,
  },
  notifButton: {
    backgroundColor: Colors.green,
    width: 44,
    height: 44,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressSection: {
    marginTop: 20,
    backgroundColor: Colors.green,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  progressLabel: {
    color: Colors.white,
    fontSize: 32,
    fontWeight: '800',
  },
  progressValue: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  progressBar: {
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 6,
    marginTop: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.white,
    borderRadius: 6,
  },
});
