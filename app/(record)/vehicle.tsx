import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { GlobalStyles, HomeStyles } from '@/constant/styles';
import { useMemo, useState } from 'react';
import { HeaderHistory } from '@/components/Header';
import { Colors } from '@/constant/colors';
import CardVehicle from '@/components/CardVehicle';
import { TabVehicle } from '@/components/TabVehicle';
import { Icon } from '@/components/Icon';
import { UploadPhoto } from '@/components/UploadPhoto';
import { Button } from '@/components/Button';
import { router } from 'expo-router';
import { Picker } from '@react-native-picker/picker';

const dummyVehicles = [
  {
    id: 1,
    plateNumber: 'B 1234 ABC',
    vehicleName: 'Toyota Hilux',
    type: 'Pickup',
    weight: '1000 KG',
    year: '2020',
    hasPhoto: true,
    status: 'Aktif',
  },
  {
    id: 2,
    plateNumber: 'D 5678 DEF',
    vehicleName: 'Isuzu Elf',
    type: 'Truk',
    weight: '1500 KG',
    year: '2019',
    hasPhoto: false,
    status: 'Maintenance',
  },
  {
    id: 3,
    plateNumber: 'B 3456 JKL',
    vehicleName: 'Becak Motor Modifikasi',
    type: 'Becak',
    weight: '20 KG',
    year: '2021',
    hasPhoto: false,
    status: 'Aktif',
  },
  {
    id: 4,
    plateNumber: 'B 1034 JJH',
    vehicleName: 'Honda Beat',
    type: 'Motor',
    weight: '59 KG',
    year: '2021',
    hasPhoto: true,
    status: 'Rusak',
  },
];

export default function Vehicle() {
  const [query, setQuery] = useState('');
  const [selectTab, setSelectTab] = useState(0);
  const [photo, setPhoto] = useState<string | null>(null);

  const filteredVehicles = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return dummyVehicles;

    return dummyVehicles.filter(
      (item) =>
        item.plateNumber.toLowerCase().includes(trimmed) ||
        item.vehicleName.toLowerCase().includes(trimmed)
    );
  }, [query]);

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar style="dark" translucent />
      <HeaderHistory title="Management Kendaraan" />

      {/* Summary Section */}
      <View style={[GlobalStyles.header, { marginTop: 15 }]}>
        <View
          style={[
            HomeStyles.info,
            { backgroundColor: Colors.greenBgLight, borderColor: Colors.greenBgLight },
          ]}>
          <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween, { paddingHorizontal: 20 }]}>
            <View>
              <Text style={[GlobalStyles.fontBold, styles.metricValue]}>5</Text>
              <Text style={[GlobalStyles.fontRegular, styles.metricLabel]}>Total Kendaraan</Text>
            </View>
            <View>
              <Text style={[GlobalStyles.fontBold, styles.metricValue]}>3</Text>
              <Text style={[GlobalStyles.fontRegular, styles.metricLabel]}>Aktif</Text>
            </View>
            <View>
              <Text style={[GlobalStyles.fontBold, styles.metricValue]}>4.5 Ton</Text>
              <Text style={[GlobalStyles.fontRegular, styles.metricLabel]}>Kapasitas Total</Text>
            </View>
          </View>
        </View>
      </View>

      {/* List Section */}
      <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={GlobalStyles.content}>
          <TabVehicle selected={selectTab} setSelected={setSelectTab} />

          {selectTab === 0 ? (
            // FORM VEHICLE
            <>
              <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
                <Icon name="car" size={18} color={Colors.green} />
                <Text style={GlobalStyles.fontSubTitle}>Informasi Kendaraan</Text>
              </View>
              <View style={GlobalStyles.formControl}>
                <View style={GlobalStyles.formField}>
                  <Text style={GlobalStyles.formLabel}>
                    <Icon name="id-card" color={Colors.green} size={14} />
                    {'  '}
                    Nomor Polisi
                  </Text>

                  <TextInput
                    placeholder="Contoh: B 1234 ABC"
                    style={GlobalStyles.textInput}
                    autoCapitalize="none"
                  />
                </View>

                <View style={GlobalStyles.formField}>
                  <Text style={GlobalStyles.formLabel}>
                    <Icon name="truck" color={Colors.green} size={14} />
                    {'  '}
                    Jenis Kendaraan
                  </Text>

                  <View style={[GlobalStyles.textSelect]}>
                    <Picker
                      style={GlobalStyles.fontRegular}
                      selectedValue={''}
                      placeholder="Pilih jenis kendaraan"
                      // onValueChange={(value) => setSelected(value)}
                    >
                      <Picker.Item style={GlobalStyles.fontRegular} value="0" label="Truk" />
                      <Picker.Item style={GlobalStyles.fontRegular} value="1" label="Pickup" />
                    </Picker>
                  </View>
                </View>

                <View style={GlobalStyles.formField}>
                  <Text style={GlobalStyles.formLabel}>
                    <Icon name="tag" color={Colors.green} size={14} />
                    {'  '}
                    Merk/Model
                  </Text>

                  <TextInput
                    placeholder="Honda Beat, Toyota Avanza ..."
                    style={GlobalStyles.textInput}
                    autoCapitalize="none"
                  />
                </View>

                <View style={GlobalStyles.formControl}>
                  <View style={GlobalStyles.formField}>
                    <Text style={GlobalStyles.formLabel}>
                      <Icon name="shopping-bag" color={Colors.green} size={14} />
                      {'  '}
                      Kapasitas Angkut
                    </Text>

                    <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
                      <TextInput
                        placeholder="0"
                        style={[GlobalStyles.textInput, { width: '60%' }]}
                        autoCapitalize="none"
                      />

                      <View style={[GlobalStyles.textSelect, { width: '38%' }]}>
                        <Picker
                          style={GlobalStyles.fontRegular}
                          selectedValue={''}
                          // onValueChange={(value) => setSelected(value)}
                        >
                          <Picker.Item style={GlobalStyles.fontRegular} value="" label="Kg" />
                          <Picker.Item style={GlobalStyles.fontRegular} value="1" label="Ton" />
                        </Picker>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={GlobalStyles.formField}>
                  <Text style={GlobalStyles.formLabel}>
                    <Icon name="calendar" color={Colors.green} size={14} />
                    {'  '}
                    Tahun Pembuatan
                  </Text>

                  <TextInput
                    keyboardType="numeric"
                    placeholder="Honda Beat, Toyota Avanza ..."
                    style={GlobalStyles.textInput}
                    autoCapitalize="none"
                  />
                </View>

                <View style={GlobalStyles.formField}>
                  <Text style={GlobalStyles.formLabel}>
                    <Icon name="info-circle" color={Colors.green} size={14} />
                    {'  '}
                    Status
                  </Text>

                  <View style={[GlobalStyles.textSelect]}>
                    <Picker
                      style={GlobalStyles.fontRegular}
                      selectedValue={''}
                      placeholder="Pilih status"
                      // onValueChange={(value) => setSelected(value)}
                    >
                      <Picker.Item style={GlobalStyles.fontRegular} value="0" label="Aktif" />
                      <Picker.Item style={GlobalStyles.fontRegular} value="1" label="Maintenance" />
                      <Picker.Item style={GlobalStyles.fontRegular} value="2" label="Rusak" />
                    </Picker>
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
                      placeholder="Masukan alamat lengkap"
                      style={GlobalStyles.textArea}
                      //   value={}
                      //   onChangeText={}
                      multiline
                      numberOfLines={4}
                    />
                  </View>
                </View>
                <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
                  <Icon name="camera" size={18} color={Colors.green} />
                  <Text style={GlobalStyles.fontSubTitle}>Foto Kendaraan</Text>
                </View>
                <UploadPhoto value={photo} onChange={setPhoto} />

                <Button title="Simpan Kendaraan" variant="primary" onPress={() => router.back()} />
              </View>
            </>
          ) : (
            // LIST VEHICLE
            <>
              <TextInput
                placeholder="Cari nopol atau merk kendaraan..."
                style={GlobalStyles.textInput}
                value={query}
                onChangeText={setQuery}
              />

              {filteredVehicles.map((vehicle) => (
                <CardVehicle
                  key={vehicle.id}
                  plateNumber={vehicle.plateNumber}
                  vehicleName={vehicle.vehicleName}
                  type={vehicle.type}
                  weight={vehicle.weight}
                  year={vehicle.year}
                  hasPhoto={vehicle.hasPhoto}
                  status={vehicle.status}
                  onEditPress={() => setSelectTab(0)}
                  onDeletePress={() => {}}
                />
              ))}

              {filteredVehicles.length === 0 && (
                <Text style={styles.emptyText}>Tidak ada kendaraan ditemukan</Text>
              )}
            </>
          )}
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  metricValue: {
    color: Colors.white,
    textAlign: 'center',
    fontSize: 18,
  },
  metricLabel: {
    color: Colors.grayLight,
    textAlign: 'center',
    fontSize: 11,
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.gray,
    marginTop: 30,
    fontSize: 13,
  },
});
