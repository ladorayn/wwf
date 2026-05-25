import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '@/constant/colors';
import { Icon } from './Icon';
import { GlobalStyles } from '@/constant/styles';

type Props = {
  selected: number;
  setSelected: (val: 0 | 1) => void;
};

export const TabSelector = ({ selected, setSelected }: Props) => {
  return (
    <View style={styles.container}>
      {/* Per Kategori */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setSelected(0)}
        style={[styles.tab, selected === 0 ? styles.tabActive : styles.tabInactive]}>
        <Icon name="list" size={14} color={selected === 0 ? Colors.white : Colors.grayDark} />
        <Text style={[styles.text, selected === 0 ? styles.textActive : styles.textInactive]}>
          Per Kategori
        </Text>
      </TouchableOpacity>

      {/* Gelondongan */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setSelected(1)}
        style={[styles.tab, selected === 1 ? styles.tabActive : styles.tabInactive]}>
        <Icon
          name="shopping-bag"
          size={14}
          color={selected === 1 ? Colors.white : Colors.grayDark}
        />
        <Text style={[styles.text, selected === 1 ? styles.textActive : styles.textInactive]}>
          Gelondongan
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#F8F9F9',
    padding: 4,
    borderRadius: 12,
    marginBottom: 15,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
    paddingVertical: 10,
  },
  tabActive: {
    backgroundColor: Colors.green,
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  tabInactive: {
    backgroundColor: 'transparent',
  },
  text: {
    fontSize: 14,
    ...GlobalStyles.fontSemiBold,
  },
  textActive: {
    color: Colors.white,
  },
  textInactive: {
    color: Colors.grayDark,
  },
});
