import React from 'react';
import { View, ViewProps } from 'react-native';
import { Colors } from '@/constant/colors';

type CardInfoVariant = 'default' | 'warning' | 'danger';

interface CardInfoProps extends ViewProps {
  variant?: CardInfoVariant;
  children?: React.ReactNode;
}

export const CardInfo: React.FC<CardInfoProps> = ({
  variant = 'default',
  children,
  style,
  ...props
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'warning':
        return {
          borderLeftColor: Colors.yellow,
          backgroundColor: '#FEF9C3',
        };
      case 'danger':
        return {
          borderLeftColor: Colors.red,
          backgroundColor: '#FEE2E2',
        };
      default:
        return {
          borderLeftColor: Colors.green,
          backgroundColor: '#F9FAFB',
        };
    }
  };

  return (
    <View
      style={[
        {
          borderLeftWidth: 4,
          borderRadius: 10,
          padding: 16,
          marginVertical: 8,
          ...getVariantStyle(),
        },
        style,
      ]}
      {...props}>
      {children}
    </View>
  );
};
