import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constant/colors';
import { Icon } from './Icon';
import { router } from 'expo-router';
import { GlobalStyles } from '@/constant/styles';

type HeaderStatProps = {
  total: string | number;
};

export function HeaderStat({ total }: HeaderStatProps) {
  return (
    <View style={styles.container}>
      <View style={{ marginBottom: 8 }}>
        <Text style={[styles.greeting, GlobalStyles.fontRegular]}>7 Oktober 2025</Text>
        <Text style={[styles.title, GlobalStyles.fontSemiBold]}>Data Sampah Hari Ini</Text>
      </View>
      <View style={styles.rowBetween}>
        <View>
          <Text style={[styles.greeting, GlobalStyles.fontRegular]}>Total Sampah Terkumpul</Text>
          <Text style={[styles.name, GlobalStyles.fontSemiBold]}>{total} Kg</Text>
        </View>

        <View style={[styles.rowBetween, { gap: 12 }]}>
          <TouchableOpacity
            onPress={() => router.push('/(base)/record')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="edit" color={Colors.white} size={18} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push('/(base)/record')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="camera" color={Colors.white} size={18} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: Colors.greenBgLight,
    marginVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.gray,
  },
  rowFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 12,
    color: Colors.white,
  },
  title: {
    fontSize: 16,
    color: Colors.white,
    marginBottom: 4,
  },
  name: {
    fontSize: 22,
    color: Colors.white,
    marginTop: -6,
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.red,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    color: Colors.white,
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
