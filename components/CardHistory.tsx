import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Colors } from '@/constant/colors';
import { Icon } from './Icon';
import { router } from 'expo-router';
import { GlobalStyles } from '@/constant/styles';
import Badge from './Badge';

type CardHistoryProps = {
  total: string;
  title: string;
  date: string;
  time: string;
  status: number;
};

export function CardHistory({ total, title, date, time, status }: CardHistoryProps) {
  const [openDetail, setOpenDetail] = useState(false);
  return (
    <TouchableOpacity style={styles.container} onPress={() => setOpenDetail(true)}>
      <View style={styles.rowBetween}>
        <View style={{ marginBottom: 8 }}>
          <Text style={[styles.title, GlobalStyles.fontSemiBold]}>{date}</Text>
          <Text style={[styles.greeting, GlobalStyles.fontRegular]}>{time}</Text>
        </View>
        <Badge
          variant={status === 0 ? 'success' : 'warning'}
          label={status === 0 ? 'KATEGORI' : 'GELONDONGAN'}
        />
      </View>
      <View style={styles.rowBetween}>
        <View>
          <Text style={[styles.name, GlobalStyles.fontSemiBold]}>{total} Kg</Text>
          <Text style={[styles.greeting, GlobalStyles.fontRegular]}>{title}</Text>
        </View>

        <View style={[styles.rowBetween, { gap: 12 }]}>
          <TouchableOpacity
            onPress={() => router.push('/(base)/record')}
            style={[styles.notifButton, { borderRadius: '50%' }]}>
            <Icon name="camera" color={Colors.white} size={18} />
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={openDetail}
        onRequestClose={() => setOpenDetail(false)}>
        <View style={GlobalStyles.modalOverlay}>
          <View style={[GlobalStyles.modalContent, { width: 400 }]}>
            <View style={[styles.modalHeader, GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
              <Text style={GlobalStyles.fontSubTitle}>Detail Input</Text>
              <TouchableOpacity onPress={() => setOpenDetail(false)}>
                <Icon name="close" size={18} color={Colors.gray} />
              </TouchableOpacity>
            </View>
            <View style={[GlobalStyles.flexRow, GlobalStyles.flexCenter, { marginTop: 20 }]}>
              <View style={{ width: '100%' }}>
                {/* Informasi Umum */}
                <Text
                  style={[
                    GlobalStyles.fontSemiBold,
                    { color: Colors.green, fontSize: 16, marginBottom: 10 },
                  ]}>
                  Informasi Umum
                </Text>

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {/* Tanggal */}
                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>TANGGAL</Text>
                    <Text style={styles.infoValue}>Kam, 24 Jul</Text>
                  </View>

                  {/* Waktu */}
                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>WAKTU</Text>
                    <Text style={styles.infoValue}>09:30 WIB</Text>
                  </View>

                  {/* Metode */}
                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>METODE</Text>
                    <Text style={styles.infoValue}>Per Kategori</Text>
                  </View>

                  {/* Total Berat */}
                  <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>TOTAL BERAT</Text>
                    <Text style={styles.infoValue}>1.3 Ton</Text>
                  </View>
                </View>

                {/* Rincian Kategori */}
                <View style={{ marginTop: 24 }}>
                  <Text
                    style={[
                      GlobalStyles.fontSemiBold,
                      { color: Colors.green, fontSize: 16, marginBottom: 12 },
                    ]}>
                    Rincian Kategori
                  </Text>

                  {/* Plastik */}
                  <View style={styles.categoryItem}>
                    <View style={styles.categoryLeft}>
                      <Icon name="trash" color={Colors.green} size={15} />
                      <Text style={styles.categoryLabel}>Plastik</Text>
                    </View>
                    <Text style={styles.categoryValue}>500 Kg</Text>
                  </View>

                  {/* Organik */}
                  <View style={styles.categoryItem}>
                    <View style={styles.categoryLeft}>
                      <Icon name="leaf" color={Colors.green} size={15} />
                      <Text style={styles.categoryLabel}>Organik</Text>
                    </View>
                    <Text style={styles.categoryValue}>0.5 Ton</Text>
                  </View>

                  {/* Kertas */}
                  <View style={styles.categoryItem}>
                    <View style={styles.categoryLeft}>
                      <Icon name="file-text" color={Colors.green} size={15} />
                      <Text style={styles.categoryLabel}>Kertas</Text>
                    </View>
                    <Text style={styles.categoryValue}>250 Kg</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: Colors.white,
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
    color: Colors.green,
  },
  title: {
    fontSize: 16,
    color: Colors.green,
  },
  name: {
    fontSize: 22,
    color: Colors.green,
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
    color: Colors.green,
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
    color: Colors.green,
    fontSize: 32,
    fontWeight: '800',
  },
  progressValue: {
    color: Colors.green,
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
  modalHeader: {
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray,
  },
  infoBox: {
    flexBasis: '48%',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  infoLabel: {
    fontSize: 10,
    color: Colors.gray,
    marginBottom: 4,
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
});
