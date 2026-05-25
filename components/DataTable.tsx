import { Colors } from '@/constant/colors';
import { GlobalStyles } from '@/constant/styles';
import React from 'react';
import { TextInput, View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

type WasteItem = {
  id: number | string;
  date: string;
  total: string;
  method: string;
  photo: boolean;
};

type DataTableProps = {
  data: WasteItem[];
  totalPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

export function DataTable({ data, totalPage, currentPage, onPageChange }: DataTableProps) {
  const renderHeader = () => (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: Colors.greenSmooth,
        paddingVertical: 10,
      }}>
      <Text style={[styles.headerCell, { flex: 1 }]}>Tanggal</Text>
      <Text style={[styles.headerCell, { flex: 1 }]}>Total</Text>
      <Text style={[styles.headerCell, { flex: 1.5 }]}>Metode</Text>
      <Text style={[styles.headerCell, { flex: 0.8, textAlign: 'center' }]}>Foto</Text>
    </View>
  );

  const renderItem = ({ item }: { item: WasteItem }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, { flex: 1 }]}>{item.date}</Text>
      <Text style={[styles.cell, { flex: 1 }]}>{item.total}</Text>

      <View style={[styles.cell, { flex: 1.5 }]}>
        <View
          style={{
            backgroundColor: item.method === 'Kategori' ? '#E9F7EF' : '#EAF4FF',
            paddingVertical: 4,
            paddingHorizontal: 8,
            borderRadius: 6,
            alignSelf: 'flex-start',
          }}>
          <Text
            style={{
              color: item.method === 'Kategori' ? Colors.green : '#007BFF',
              fontFamily: 'Poppins-Medium',
              fontSize: 10,
            }}>
            {item.method}
          </Text>
        </View>
      </View>

      <Text style={[styles.cell, { flex: 0.8, textAlign: 'center' }]}>
        {item.photo ? '✓' : '✗'}
      </Text>
    </View>
  );

  const renderPagination = () => (
    <View style={styles.pagination}>
      <TouchableOpacity
        onPress={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={[styles.pageButton, currentPage === 1 && styles.disabledButton]}>
        <Text style={styles.pageButtonText}>Prev</Text>
      </TouchableOpacity>

      <Text style={styles.pageInfo}>
        Hal {currentPage} dari {totalPage}
      </Text>

      <TouchableOpacity
        onPress={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPage}
        style={[styles.pageButton, currentPage === totalPage && styles.disabledButton]}>
        <Text style={styles.pageButtonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View
        style={[
          GlobalStyles.flexRow,
          GlobalStyles.flexBetween,
          {
            backgroundColor: Colors.green,
            paddingHorizontal: 12,
            paddingVertical: 6,
          },
        ]}>
        <Text style={[GlobalStyles.fontSubTitle, { color: Colors.white }]}>Data Input Sampah</Text>
        <TextInput
          placeholder="Cari..."
          style={[
            GlobalStyles.textInput,
            {
              height: 45,
              fontSize: 12,
              backgroundColor: Colors.opacity,
              paddingVertical: 0,
              width: '40%',
            },
          ]}
          autoCapitalize="none"
        />
      </View>
      {renderHeader()}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', padding: 16 }}>Tidak ada data</Text>
        }
      />
      {renderPagination()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.gray,
  },
  headerCell: {
    fontFamily: 'Poppins-Medium',
    color: Colors.green,
    fontSize: 14,
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingVertical: 10,
  },
  cell: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: Colors.grayDark,
    paddingHorizontal: 10,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  pageButton: {
    backgroundColor: Colors.green,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  disabledButton: {
    backgroundColor: '#C8E6C9',
  },
  pageButtonText: {
    color: '#FFF',
    fontFamily: 'Poppins-Medium',
  },
  pageInfo: {
    color: '#333',
    fontFamily: 'Poppins-Medium',
  },
});
