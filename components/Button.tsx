import { forwardRef } from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import { Icon } from './Icon';
import { Colors } from '@/constant/colors';
import { GlobalStyles } from '@/constant/styles';

type ButtonProps = {
  title: string;
  variant?: 'primary' | 'link' | 'success' | 'danger' | 'info' | 'secondary' | 'warning';
  icon?: any;
  iconPosition?: 'left' | 'right';
} & TouchableOpacityProps;

export const Button = forwardRef<View, ButtonProps>(
  (
    { title, variant = 'primary', icon, iconPosition = 'left', disabled, ...touchableProps },
    ref
  ) => {
    const hasIcon = !!icon;
    const iconColor =
      variant === 'link' || variant === 'warning'
        ? Colors.black
        : variant === 'secondary'
          ? Colors.green
          : Colors.white;
    const textColorClass =
      variant === 'link' || variant === 'warning'
        ? Colors.grayDark
        : variant === 'secondary'
          ? 'text-[#2d5a3d]'
          : 'text-white';

    return (
      <TouchableOpacity
        ref={ref}
        {...touchableProps}
        disabled={disabled}
        className={`${styles.button} ${styles[variant]} ${touchableProps.className || ''} ${hasIcon && title.length > 0 ? 'gap-2' : ''} ${disabled ? 'opacity-50' : ''}`}>
        {hasIcon && iconPosition === 'left' && <Icon name={icon} color={iconColor} size={15} />}
        <Text
          style={GlobalStyles.fontSemiBold}
          className={`${textColorClass} text-center font-semibold`}>
          {title}
        </Text>
        {hasIcon && iconPosition === 'right' && <Icon name={icon} color={iconColor} size={15} />}
      </TouchableOpacity>
    );
  }
);

Button.displayName = 'Button';

const styles = {
  primary: 'bg-[#2d5a3d]',
  success: `bg-[#8BA635]`,
  danger: `bg-[#DD4737]`,
  info: `bg-blue-500`,
  warning: `bg-[#FFC108]`,
  secondary: 'bg-white border border-[#2d5a3d]',
  link: 'bg-gray-50 border border-gray-200',
  button: 'flex flex-row justify-center items-center rounded-[12px] p-3 min-w-[44px]',
};
