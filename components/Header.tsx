import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constant/colors';
import { Icon } from './Icon';
import { router } from 'expo-router';
import { GlobalStyles } from '@/constant/styles';

type HeaderProps = {
  name: string;
  branch: string;
};

type HeaderRecordProps = {
  title: string;
};

export function Header({ name, branch }: HeaderProps) {
  return (
    <View style={styles.container}>
      {/* Greeting + Online status */}
      <View style={styles.rowBetween}>
        <View>
          <Text style={[styles.greeting, GlobalStyles.fontRegular]}>{branch}</Text>
          <Text style={[styles.name, GlobalStyles.fontSemiBold]}>Hi, {name}</Text>
        </View>

        <View style={[styles.rowBetween, { gap: 12 }]}>
          <TouchableOpacity
            onPress={() => router.push('/notification')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="bell" color={Colors.white} size={18} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push('/(base)/profile')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="user" color={Colors.white} size={18} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export function HeaderRecord({ title }: HeaderRecordProps) {
  return (
    <View style={styles.container}>
      {/* Greeting + Online status */}
      <View style={styles.rowBetween}>
        <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="arrow-left" color={Colors.white} size={18} />
          </TouchableOpacity>
          <Text style={[styles.name, GlobalStyles.fontSemiBold, { fontSize: 18 }]}>{title}</Text>
        </View>

        <View style={[styles.rowBetween, { gap: 12 }]}>
          <TouchableOpacity
            onPress={() => router.push('/(base)/record')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="question-circle" color={Colors.white} size={18} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export function HeaderHistory({ title }: HeaderRecordProps) {
  return (
    <View style={styles.container}>
      {/* Greeting + Online status */}
      <View style={styles.rowBetween}>
        <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="arrow-left" color={Colors.white} size={18} />
          </TouchableOpacity>
          <Text style={[styles.name, GlobalStyles.fontSemiBold, { fontSize: 18 }]}>{title}</Text>
        </View>

        <View style={[styles.rowBetween, { gap: 12 }]}>
          <TouchableOpacity
            onPress={() => router.push('/(base)/record')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="download" color={Colors.white} size={18} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push('/(base)/record')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="history" color={Colors.white} size={18} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export function HeaderProfile({ title }: HeaderRecordProps) {
  return (
    <View style={styles.container}>
      {/* Greeting + Online status */}
      <View style={styles.rowBetween}>
        <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="arrow-left" color={Colors.white} size={18} />
          </TouchableOpacity>
          <Text style={[styles.name, GlobalStyles.fontSemiBold, { fontSize: 18 }]}>{title}</Text>
        </View>

        <View style={[styles.rowBetween, { gap: 12 }]}>
          <TouchableOpacity
            onPress={() => router.push('/(user)/edit')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="edit" color={Colors.white} size={18} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export function HeaderBack({ title }: HeaderRecordProps) {
  return (
    <View style={styles.container}>
      {/* Greeting + Online status */}
      <View style={styles.rowBetween}>
        <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="arrow-left" color={Colors.white} size={18} />
          </TouchableOpacity>
          <Text style={[styles.name, GlobalStyles.fontSemiBold, { fontSize: 18 }]}>{title}</Text>
        </View>

        <View style={[styles.rowBetween, { gap: 12 }]}></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 22,
    paddingVertical: 8,
    backgroundColor: Colors.greenBgLight,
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
    fontSize: 14,
    color: Colors.white,
  },
  name: {
    fontSize: 22,
    color: Colors.white,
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
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 42,
    height: 42,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressSection: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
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
