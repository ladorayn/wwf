import React from 'react';
import { View, Text } from 'react-native';
import { Icon } from './Icon';
import { Colors } from '@/constant/colors';

type TabItemProps = {
  icon: any;
  label: string;
  focused: boolean;
};

export function TabItem({ icon, label, focused }: TabItemProps) {
  return (
    <View
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        height: 60,
        width: 80,
        marginTop: 50,
      }}>
      <Icon name={icon} color={focused ? Colors.green : Colors.gray} size={24} />
      <Text
        style={{
          color: focused ? Colors.green : Colors.gray,
          fontSize: 12,
          fontFamily: 'Poppins-SemiBold',
          marginTop: 4,
        }}>
        {label}
      </Text>
    </View>
  );
}
