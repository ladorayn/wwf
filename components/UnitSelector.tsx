import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { GlobalStyles } from '@/constant/styles';
import { Colors } from '@/constant/colors';
import { Icon } from './Icon';
import { useUnits } from '@/lib/hooks/useWaste';
import type { Unit } from '@/lib/types/api';

interface UnitSelectorProps {
  visible: boolean;
  selectedUnitId?: number;
  onSelect: (unit: Unit) => void;
  onClose: () => void;
}

export const UnitSelector: React.FC<UnitSelectorProps> = ({
  visible,
  selectedUnitId,
  onSelect,
  onClose,
}) => {
  const { data: units, isLoading } = useUnits();

  const handleSelect = (unit: Unit) => {
    onSelect(unit);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.bottomSheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <Text style={styles.title}>Pilih Satuan</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="times" size={20} color={Colors.gray} />
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.green} />
            </View>
          ) : (
            <ScrollView style={styles.content}>
              {units?.map((unit) => (
                <TouchableOpacity
                  key={unit.id}
                  style={[
                    styles.unitItem,
                    selectedUnitId === unit.id && styles.unitItemSelected,
                  ]}
                  onPress={() => handleSelect(unit)}>
                  <View style={styles.unitInfo}>
                    <Text style={styles.unitSymbol}>{unit.symbol}</Text>
                    <Text style={styles.unitName}>{unit.name}</Text>
                  </View>
                  {selectedUnitId === unit.id && (
                    <Icon name="check" size={18} color={Colors.green} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = {
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.grayLight,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: Colors.greenBgLight,
  },
  closeButton: {
    padding: 5,
  },
  content: {
    padding: 15,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center' as const,
  },
  unitItem: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray,
  },
  unitItemSelected: {
    borderColor: Colors.green,
    backgroundColor: Colors.greenSmooth,
  },
  unitInfo: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 10,
  },
  unitSymbol: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    color: Colors.green,
  },
  unitName: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: Colors.greenBgLight,
  },
};
