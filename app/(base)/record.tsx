import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, TextInput, ActivityIndicator, Alert } from 'react-native';
import { GlobalStyles, HomeStyles } from '@/constant/styles';
import { IconInfo } from '@/components/IconInfo';
import { Colors } from '@/constant/colors';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { HeaderRecord } from '@/components/Header';
import { useState, useMemo, useCallback } from 'react';
import { TabSelector } from '@/components/TabsFilter';
import { Icon } from '../../components/Icon';
import { Button } from '@/components/Button';
import { router } from 'expo-router';
import { UnitSelector } from '@/components/UnitSelector';
import {
  useWasteCategories,
  useWasteTypes,
  useStoreWastePerCategory,
  useStoreWasteBulk,
  useUnits,
} from '@/lib/hooks/useWaste';
import type { Unit, WasteItem } from '@/lib/types/api';
import * as ImagePicker from 'expo-image-picker';
import { UploadPhoto } from '@/components/UploadPhoto';

interface WasteInputData {
  categoryId: number;
  typeId: number;
  weight: string;
  unitId: number;
}

export default function Record() {
  const [selectTab, setSelectTab] = useState(0);
  const [photo, setPhoto] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  // Per Category states
  const [wasteInputs, setWasteInputs] = useState<Record<string, WasteInputData>>({});
  const [unitSelectorVisible, setUnitSelectorVisible] = useState(false);
  const [selectedInputKey, setSelectedInputKey] = useState<string | null>(null);

  // Bulk states
  const [bulkWeight, setBulkWeight] = useState('');
  const [bulkUnitId, setBulkUnitId] = useState<number | undefined>();
  const [bulkUnitSelectorVisible, setBulkUnitSelectorVisible] = useState(false);

  // Fetch data
  const { data: categories, isLoading: categoriesLoading } = useWasteCategories();
  const { data: wasteTypes, isLoading: typesLoading } = useWasteTypes();
  const { data: units } = useUnits();

  // Mutations
  const storePerCategory = useStoreWastePerCategory();
  const storeBulk = useStoreWasteBulk();

  // Get current date
  const currentDate = useMemo(() => {
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];
    return `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  }, []);

  const currentDateISO = useMemo(() => {
    const now = new Date();
    return now.toISOString().split('T')[0];
  }, []);

  // Group waste types by category
  const wasteTypesByCategory = useMemo(() => {
    if (!wasteTypes || !categories) return {};

    const grouped: Record<number, typeof wasteTypes> = {};
    categories.forEach((cat) => {
      grouped[cat.id] = wasteTypes.filter((type) => type.waste_category_id === cat.id);
    });
    return grouped;
  }, [wasteTypes, categories]);

  // Calculate total weight for per category
  const totalWeight = useMemo(() => {
    let total = 0;
    Object.values(wasteInputs).forEach((input) => {
      const weight = parseFloat(input.weight);
      if (!isNaN(weight)) {
        // Convert to kg if needed (assuming unit_id 1 is Kg, 2 is Ton)
        if (input.unitId === 2) {
          total += weight * 1000;
        } else {
          total += weight;
        }
      }
    });
    return total;
  }, [wasteInputs]);

  const handleInputChange = (categoryId: number, typeId: number, weight: string) => {
    const key = `${categoryId}-${typeId}`;
    setWasteInputs((prev) => ({
      ...prev,
      [key]: {
        categoryId,
        typeId,
        weight,
        unitId: prev[key]?.unitId || 1, // Default to Kg
      },
    }));
  };

  const handleUnitSelect = (categoryId: number, typeId: number) => {
    const key = `${categoryId}-${typeId}`;
    setSelectedInputKey(key);
    setUnitSelectorVisible(true);
  };

  const handleUnitChange = (unit: Unit) => {
    if (selectedInputKey) {
      setWasteInputs((prev) => ({
        ...prev,
        [selectedInputKey]: {
          ...prev[selectedInputKey],
          unitId: unit.id,
        },
      }));
    }
  };

  const handleBulkUnitChange = (unit: Unit) => {
    setBulkUnitId(unit.id);
  };

  const resetForm = useCallback(() => {
    setWasteInputs({});
    setBulkWeight('');
    setBulkUnitId(undefined);
    setBulkUnitSelectorVisible(false);
    setUnitSelectorVisible(false);
    setSelectedInputKey(null);
    setNotes('');
    setPhoto(null);
  }, []);

  const handleSubmitPerCategory = async () => {
    try {
      // Validate inputs
      const wasteItems: WasteItem[] = [];
      Object.values(wasteInputs).forEach((input) => {
        const weight = parseFloat(input.weight);
        if (!isNaN(weight) && weight > 0) {
          wasteItems.push({
            waste_category_id: input.categoryId,
            waste_type_id: input.typeId,
            weight,
            unit_id: input.unitId,
          });
        }
      });

      if (wasteItems.length === 0) {
        Alert.alert('Error', 'Harap isi minimal satu kategori sampah');
        return;
      }

      let photoFile;
      if (photo) {
        const filename = photo.split('/').pop() || 'photo.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : 'image/jpeg';

        photoFile = {
          uri: photo,
          name: filename,
          type,
        } as any;
      }

      await storePerCategory.mutateAsync({
        collection_date: currentDateISO,
        waste_items: wasteItems,
        notes: notes || undefined,
        photo: photoFile,
      });

      resetForm();

      Alert.alert('Berhasil', 'Data sampah berhasil disimpan', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || 'Gagal menyimpan data sampah');
    }
  };

  const handleSubmitBulk = async () => {
    try {
      const weight = parseFloat(bulkWeight);

      if (!bulkUnitId) {
        Alert.alert('Error', 'Harap pilih satuan berat');
        return;
      }

      if (isNaN(weight) || weight <= 0) {
        Alert.alert('Error', 'Harap isi berat sampah dengan benar');
        return;
      }

      let photoFile;
      if (photo) {
        const filename = photo.split('/').pop() || 'photo.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : 'image/jpeg';

        photoFile = {
          uri: photo,
          name: filename,
          type,
        } as any;
      }

      await storeBulk.mutateAsync({
        collection_date: currentDateISO,
        total_weight: weight,
        unit_id: bulkUnitId,
        notes: notes || undefined,
        photo: photoFile,
      });

      resetForm();

      Alert.alert('Berhasil', 'Data sampah berhasil disimpan', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || 'Gagal menyimpan data sampah');
    }
  };

  const getUnitSymbol = useCallback(
    (unitId?: number) => {
      if (!unitId) return 'Kg';
      const unit = units?.find((item) => item.id === unitId);
      return unit?.symbol || 'Kg';
    },
    [units]
  );

  if (categoriesLoading || typesLoading) {
    return (
      <SafeAreaView style={GlobalStyles.container}>
        <StatusBar style="dark" translucent />
        <HeaderRecord title="Input Data Sampah" />
        <View
          style={[
            GlobalStyles.content,
            { flex: 1, justifyContent: 'center', alignItems: 'center' },
          ]}>
          <ActivityIndicator size="large" color={Colors.green} />
          <Text style={[GlobalStyles.fontRegular, { marginTop: 10 }]}>Memuat data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar style="dark" translucent />
      <HeaderRecord title="Input Data Sampah" />
      <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={[GlobalStyles.header, { marginTop: 15 }]}>
          <View
            style={[
              HomeStyles.info,
              { backgroundColor: Colors.greenBgLight, borderColor: Colors.greenBgLight },
            ]}>
            <View style={[HomeStyles.infoText]}>
              <View style={[GlobalStyles.flexRow, { gap: 15 }]}>
                <IconInfo icon="calendar" size={50} backgroundColor={Colors.green} rounded />
                <View>
                  <Text
                    style={[GlobalStyles.fontRegular, { color: Colors.grayLight, fontSize: 11 }]}>
                    Tanggal Input
                  </Text>
                  <Text style={[GlobalStyles.fontBold, { color: Colors.white, fontSize: 18 }]}>
                    {currentDate}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={GlobalStyles.content}>
          <TabSelector selected={selectTab} setSelected={setSelectTab} />
          {selectTab === 0 ? (
            <>
              <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
                <Icon name="recycle" size={18} color={Colors.green} />
                <Text style={GlobalStyles.fontSubTitle}>Input Berat Per Kategori Sampah</Text>
              </View>

              {categories?.map((category) => {
                const types = wasteTypesByCategory[category.id] || [];
                if (types.length === 0) return null;

                return (
                  <View key={category.id} style={{ marginVertical: 10 }}>
                    <Text
                      style={[
                        GlobalStyles.fontSemiBold,
                        { color: Colors.green, fontSize: 16, marginBottom: 10 },
                      ]}>
                      {category.name}
                    </Text>

                    {types.map((type) => {
                      const key = `${category.id}-${type.id}`;
                      const inputData = wasteInputs[key] || {
                        categoryId: category.id,
                        typeId: type.id,
                        weight: '0',
                        unitId: 1,
                      };

                      return (
                        <View key={type.id} style={GlobalStyles.formControl}>
                          <View style={GlobalStyles.formField}>
                            <Text style={GlobalStyles.formLabel}>
                              <Icon name="trash" color={Colors.green} size={14} />
                              {'  '}
                              {type.name}
                            </Text>

                            <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
                              <TextInput
                                placeholder="0"
                                style={[GlobalStyles.textInput, { width: '70%' }]}
                                autoCapitalize="none"
                                keyboardType="decimal-pad"
                                value={inputData.weight}
                                onChangeText={(text) =>
                                  handleInputChange(category.id, type.id, text)
                                }
                              />

                              <Button
                                title={getUnitSymbol(inputData.unitId)}
                                variant="secondary"
                                icon="chevron-down"
                                iconPosition="right"
                                onPress={() => handleUnitSelect(category.id, type.id)}
                                style={{ width: '28%', paddingVertical: 12 }}
                              />
                            </View>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                );
              })}

              <View
                style={[
                  HomeStyles.info,
                  {
                    backgroundColor: Colors.greenSmooth,
                    borderColor: Colors.gray,
                    paddingVertical: 20,
                    marginVertical: 20,
                  },
                ]}>
                <View style={[HomeStyles.infoText]}>
                  <View style={[GlobalStyles.flexRow, { gap: 15 }]}>
                    <IconInfo icon="calculator" size={50} backgroundColor={Colors.green} rounded />
                    <View>
                      <Text
                        style={[
                          GlobalStyles.fontRegular,
                          { color: Colors.greenBgLight, fontSize: 11 },
                        ]}>
                        Total Keseluruhan
                      </Text>
                      <Text style={[GlobalStyles.fontBold, { color: Colors.green, fontSize: 18 }]}>
                        {totalWeight.toFixed(2)} Kg
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <View style={GlobalStyles.formControl}>
                <View style={GlobalStyles.formField}>
                  <Text style={GlobalStyles.formLabel}>
                    <Icon name="sticky-note" color={Colors.green} size={14} />
                    {'  '}
                    Catatan (Opsional)
                  </Text>

                  <TextInput
                    placeholder="Masukan catatan"
                    style={GlobalStyles.textArea}
                    value={notes}
                    onChangeText={setNotes}
                    multiline
                    numberOfLines={4}
                  />
                </View>
              </View>
            </>
          ) : (
            <>
              <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
                <Icon name="shopping-bag" size={18} color={Colors.green} />
                <Text style={GlobalStyles.fontSubTitle}>Input Total Berat Sampah</Text>
              </View>
              <View style={GlobalStyles.formControl}>
                <View style={GlobalStyles.formField}>
                  <Text style={GlobalStyles.formLabel}>
                    <Icon name="balance-scale" color={Colors.green} size={14} />
                    {'  '}
                    Total Berat Sampah
                  </Text>

                  <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
                    <TextInput
                      placeholder="0"
                      style={[GlobalStyles.textInput, { width: '70%' }]}
                      autoCapitalize="none"
                      keyboardType="decimal-pad"
                      value={bulkWeight}
                      onChangeText={setBulkWeight}
                    />

                    <Button
                      title={bulkUnitId ? getUnitSymbol(bulkUnitId) : 'Kg'}
                      variant="secondary"
                      icon="chevron-down"
                      iconPosition="right"
                      onPress={() => setBulkUnitSelectorVisible(true)}
                      style={{ width: '28%', paddingVertical: 12 }}
                    />
                  </View>
                </View>
              </View>

              <View style={GlobalStyles.formControl}>
                <View style={GlobalStyles.formField}>
                  <Text style={GlobalStyles.formLabel}>
                    <Icon name="sticky-note" color={Colors.green} size={14} />
                    {'  '}
                    Catatan (Opsional)
                  </Text>

                  <TextInput
                    placeholder="Masukan catatan"
                    style={GlobalStyles.textArea}
                    value={notes}
                    onChangeText={setNotes}
                    multiline
                    numberOfLines={4}
                  />
                </View>
              </View>
            </>
          )}
          <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
            <Icon name="camera" size={18} color={Colors.green} />
            <Text style={GlobalStyles.fontSubTitle}>Foto Dokumentasi (Opsional)</Text>
          </View>
          <UploadPhoto value={photo} onChange={setPhoto} />

          <Button
            title={
              storePerCategory.isPending || storeBulk.isPending
                ? 'Menyimpan...'
                : 'Simpan Data Sampah'
            }
            variant="primary"
            onPress={selectTab === 0 ? handleSubmitPerCategory : handleSubmitBulk}
            disabled={storePerCategory.isPending || storeBulk.isPending}
          />
        </View>
      </KeyboardAwareScrollView>

      {/* Unit Selector for Per Category */}
      <UnitSelector
        visible={unitSelectorVisible}
        selectedUnitId={selectedInputKey ? wasteInputs[selectedInputKey]?.unitId : undefined}
        onSelect={handleUnitChange}
        onClose={() => setUnitSelectorVisible(false)}
      />

      {/* Unit Selector for Bulk */}
      <UnitSelector
        visible={bulkUnitSelectorVisible}
        selectedUnitId={bulkUnitId}
        onSelect={handleBulkUnitChange}
        onClose={() => setBulkUnitSelectorVisible(false)}
      />
    </SafeAreaView>
  );
}
