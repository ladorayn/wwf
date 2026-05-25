import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { Icon } from './Icon';
import { Colors } from '@/constant/colors';
import Badge from './Badge';
import { GlobalStyles } from '@/constant/styles';

type CardVehicleProps = {
  plateNumber: string;
  vehicleName: string;
  type: string;
  weight: string;
  year: string;
  hasPhoto: boolean;
  status?: string;
  onEditPress?: () => void;
  onDeletePress?: () => void;
};

const CardVehicle: React.FC<CardVehicleProps> = ({
  plateNumber,
  vehicleName,
  type,
  weight,
  year,
  hasPhoto,
  status = 'Aktif',
  onEditPress,
  onDeletePress,
}) => {
  const [openDetail, setOpenDetail] = useState(false);

  const getTypeIcon = (types: string) => {
    switch (types) {
      case 'Motor':
        return <Icon name="motorcycle" size={18} color={Colors.white} />;
      case 'Mobil':
        return <Icon name="car" size={18} color={Colors.white} />;
      case 'Truk':
        return <Icon name="car" size={18} color={Colors.white} />;
      case 'Pickup':
        return <Icon name="car" size={18} color={Colors.white} />;
      case 'Becak':
        return <Icon name="motorcycle" size={18} color={Colors.white} />;

      default:
        break;
    }
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconBox}>{getTypeIcon(type)}</View>
          <View>
            <Text style={styles.plate}>{plateNumber}</Text>
            <Text style={styles.vehicleName}>{vehicleName}</Text>
          </View>
        </View>
        <Badge
          label={status}
          variant={status === 'Aktif' ? 'success' : status === 'Maintenance' ? 'warning' : 'danger'}
        />
      </View>

      {/* Info Rows */}
      <View style={styles.rowBetween}>
        <View style={styles.infoItem}>
          <View style={{ width: 28 }}>
            <Icon name="cog" size={16} color={Colors.green} />
          </View>
          <Text style={styles.infoText}>{type}</Text>
        </View>
        <View style={styles.infoItem}>
          <View style={{ width: 28 }}>
            <Icon name="balance-scale" size={16} color={Colors.green} />
          </View>
          <Text style={styles.infoText}>{weight}</Text>
        </View>
      </View>

      <View style={styles.rowBetween}>
        <View style={styles.infoItem}>
          <View style={{ width: 28 }}>
            <Icon name="calendar" size={16} color={Colors.green} />
          </View>
          <Text style={styles.infoText}>Tahun {year}</Text>
        </View>
        <View style={styles.infoItem}>
          <View style={{ width: 28 }}>
            <Icon name="camera" size={16} color={Colors.green} />
          </View>
          <Text style={styles.infoText}>{hasPhoto ? 'Ada Foto' : 'Belum Ada Foto'}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.actionBtn, { borderColor: Colors.blue }]}
          onPress={() => setOpenDetail(true)}>
          <Icon name="eye" size={16} color={Colors.blue} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, { borderColor: Colors.green }]}
          onPress={onEditPress}>
          <Icon name="edit" size={16} color={Colors.green} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, { borderColor: Colors.red }]}
          onPress={onDeletePress}>
          <Icon name="trash" size={16} color={Colors.red} />
        </TouchableOpacity>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={openDetail}
        onRequestClose={() => setOpenDetail(false)}>
        <View style={GlobalStyles.modalOverlay}>
          <View style={[GlobalStyles.modalContent, { width: 400 }]}>
            <View style={[styles.modalHeader, GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
              <Text style={GlobalStyles.fontSubTitle}>Detail {plateNumber}</Text>
              <TouchableOpacity onPress={() => setOpenDetail(false)}>
                <Icon name="close" size={18} color={Colors.gray} />
              </TouchableOpacity>
            </View>
            <View style={[GlobalStyles.flexRow, GlobalStyles.flexCenter, { marginTop: 20 }]}>
              <View style={{ width: '100%' }}>
                <View style={styles.headerLeft}>
                  <View style={styles.iconBox}>{getTypeIcon(type)}</View>
                  <View>
                    <Text style={styles.plate}>{plateNumber}</Text>
                    <Text style={styles.vehicleName}>{vehicleName}</Text>
                  </View>
                </View>
                <View style={{ gap: 8, marginVertical: 10 }}>
                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>Jenis</Text>
                    <Text style={styles.infoValue}>{type}</Text>
                  </View>

                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>Kapasitas</Text>
                    <Text style={styles.infoValue}>{weight}</Text>
                  </View>

                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>Tahun</Text>
                    <Text style={styles.infoValue}>{year}</Text>
                  </View>

                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>Status</Text>
                    <Badge
                      label={status}
                      variant={
                        status === 'Aktif'
                          ? 'success'
                          : status === 'Maintenance'
                            ? 'warning'
                            : 'danger'
                      }
                    />
                  </View>

                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>Foto</Text>
                    <Text style={styles.infoValue}>{hasPhoto ? 'Ada' : 'Tidak Ada'}</Text>
                  </View>

                  <View>
                    <Text style={styles.infoLabel}>Catatan</Text>
                    <View
                      style={{
                        padding: 10,
                        borderColor: Colors.gray,
                        borderWidth: 1,
                        borderRadius: 8,
                      }}>
                      <Text style={styles.infoValue}>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequuntur odit
                        nisi
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={[
                      styles.infoLabel,
                      { textAlign: 'center', color: Colors.gray, marginTop: 10 },
                    ]}>
                    Ditambahkan: 15/1/2025
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CardVehicle;

//
// ---- STYLES ----
//
const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.grayLight,
    padding: 16,
    backgroundColor: Colors.white,
    marginVertical: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    backgroundColor: Colors.green,
    borderRadius: 8,
    padding: 8,
    marginRight: 12,
  },
  plate: {
    color: Colors.green,
    fontFamily: 'Poppins-SemiBold',
  },
  vehicleName: {
    fontSize: 12,
    color: Colors.gray,
    fontFamily: 'Poppins-Regular',
  },
  badge: {
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
  },
  infoText: {
    color: Colors.green,
    fontFamily: 'Poppins-Medium',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  actionBtn: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginLeft: 8,
  },
  infoLabel: {
    color: Colors.gray,
    fontFamily: 'Poppins-Regular',
  },
  infoValue: {
    fontSize: 14,
    color: Colors.green,
    fontFamily: 'Poppins-SemiBold',
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryLabel: {
    fontSize: 14,
    color: Colors.green,
    fontFamily: 'Poppins-Regular',
  },
  categoryValue: {
    fontSize: 14,
    color: Colors.green,
    fontFamily: 'Poppins-SemiBold',
  },
  infoBox: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalHeader: {
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray,
  },
});
