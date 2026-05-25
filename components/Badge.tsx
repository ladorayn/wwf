import { Colors } from '@/constant/colors';
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const Badge: React.FC<BadgeProps> = ({ label, variant = 'default' }) => {
  const styles = getStyles(variant);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
};

const getStyles = (variant: BadgeVariant) =>
  StyleSheet.create({
    container: {
      borderRadius: 20,
      paddingVertical: 5,
      paddingHorizontal: 13,
      maxWidth: 190,
      backgroundColor:
        variant === 'default'
          ? Colors.grayLight
          : variant === 'danger'
            ? Colors.white
            : variant === 'success'
              ? Colors.greenSmooth // hijau
              : Colors.yellow, // oranye
      borderWidth: 1,
      borderColor:
        variant === 'success' ? Colors.green : variant === 'danger' ? Colors.red : 'transparent',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 4,
    },
    text: {
      color:
        variant === 'success'
          ? Colors.green
          : variant === 'danger'
            ? Colors.red
            : variant === 'warning'
              ? Colors.greenDark
              : Colors.white,
      fontWeight: '700',
      fontSize: 10,
    },
  });

export default Badge;
