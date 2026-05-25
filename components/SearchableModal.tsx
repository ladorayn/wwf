import { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from './Icon';
import { Colors } from '@/constant/colors';
import { GlobalStyles } from '@/constant/styles';

interface SearchableModalProps<T> {
  visible: boolean;
  title: string;
  data: T[] | undefined;
  isLoading?: boolean;
  searchPlaceholder?: string;
  onClose: () => void;
  onSelect: (item: T) => void;
  renderItem: (item: T) => string;
  getKey: (item: T) => string | number;
  selectedValue?: string | number;
}

export function SearchableModal<T>({
  visible,
  title,
  data,
  isLoading = false,
  searchPlaceholder = 'Cari...',
  onClose,
  onSelect,
  renderItem,
  getKey,
  selectedValue,
}: SearchableModalProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = data?.filter((item) =>
    renderItem(item).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (item: T) => {
    onSelect(item);
    setSearchQuery('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <SafeAreaView style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="times" size={24} color={Colors.gray} />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Icon name="search" size={20} color={Colors.gray} />
            <TextInput
              style={styles.searchInput}
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Icon name="times-circle" size={20} color={Colors.gray} />
              </TouchableOpacity>
            )}
          </View>

          {/* List */}
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.green} />
              <Text style={[GlobalStyles.fontRegular, { marginTop: 12, color: Colors.gray }]}>
                Memuat data...
              </Text>
            </View>
          ) : filteredData && filteredData.length > 0 ? (
            <FlatList
              data={filteredData}
              keyExtractor={(item) => String(getKey(item))}
              renderItem={({ item }) => {
                const isSelected = String(getKey(item)) === String(selectedValue);
                return (
                  <TouchableOpacity
                    style={[styles.listItem, isSelected && styles.listItemSelected]}
                    onPress={() => handleSelect(item)}>
                    <Text style={[styles.listItemText, isSelected && styles.listItemTextSelected]}>
                      {renderItem(item)}
                    </Text>
                    {isSelected && <Icon name="check" size={20} color={Colors.green} />}
                  </TouchableOpacity>
                );
              }}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Icon name="inbox" size={48} color={Colors.gray} />
              <Text style={[GlobalStyles.fontRegular, { marginTop: 12, color: Colors.gray }]}>
                {searchQuery ? 'Tidak ada hasil' : 'Tidak ada data'}
              </Text>
            </View>
          )}
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.grayLight,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: Colors.green,
  },
  closeButton: {
    padding: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.whiteBg,
    margin: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: Colors.black,
    paddingVertical: 4,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: Colors.white,
  },
  listItemSelected: {
    backgroundColor: Colors.greenSmooth,
  },
  listItemText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: Colors.black,
    flex: 1,
  },
  listItemTextSelected: {
    fontFamily: 'Poppins-SemiBold',
    color: Colors.green,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.grayLight,
    marginHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
});
