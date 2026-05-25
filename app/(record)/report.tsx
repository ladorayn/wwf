import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { View, Text } from 'react-native';
import { GlobalStyles, HomeStyles } from '@/constant/styles';
import { HeaderHistory } from '@/components/Header';
import { Colors } from '@/constant/colors';
import { Icon } from '@/components/Icon';
import { Button } from '@/components/Button';
import { IconInfo } from '@/components/IconInfo';
import { DataVisualizationChart } from '@/components/DataVisualizationChart';
import { DataTable } from '@/components/DataTable';

const allData = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  date: `Okt ${i + 1}`,
  total: `${(Math.random() * 200).toFixed(1)} Kg`,
  method: i % 2 === 0 ? 'Kategori' : 'Gelondongan',
  photo: i % 3 === 0,
}));

const ITEMS_PER_PAGE = 5;

export default function Report() {
  const [page, setPage] = useState(1);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const paginatedData = allData.slice(start, end);
  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar style="dark" translucent />
      <HeaderHistory title="Laporan Data Sampah" />

      {/* Summary Section */}
      <View style={[GlobalStyles.header, { marginTop: 15 }]}>
        <View
          style={[
            {
              backgroundColor: Colors.greenBgLight,
              borderColor: Colors.greenBgLight,
              borderRadius: 16,
              padding: 16,
              gap: 5,
            },
          ]}>
          <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
            <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
              <IconInfo icon="calendar" size={30} rounded />
              <Text style={[GlobalStyles.fontRegular, { fontSize: 13, color: Colors.white }]}>
                Periode :
              </Text>
            </View>

            <Button
              title="30 Hari Terakhir"
              variant="secondary"
              icon="chevron-down"
              iconPosition="right"
              onPress={() => {}}
              style={{
                width: '65%',
                paddingVertical: 12,
                backgroundColor: Colors.gray,
              }}
            />
          </View>

          <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
            <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
              <IconInfo icon="calendar" size={30} rounded />
              <Text style={[GlobalStyles.fontRegular, { fontSize: 13, color: Colors.white }]}>
                Metode :
              </Text>
            </View>

            <Button
              title="Semua Metode"
              variant="secondary"
              icon="chevron-down"
              iconPosition="right"
              onPress={() => {}}
              style={{
                width: '65%',
                paddingVertical: 12,
                backgroundColor: Colors.gray,
              }}
            />
          </View>
        </View>
      </View>

      {/* List Section */}
      <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={GlobalStyles.content}>
          <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
            <View
              style={[
                HomeStyles.progressSection,
                { marginVertical: 0, marginBottom: 12, height: 120, width: '48%' },
              ]}>
              <IconInfo
                icon="balance-scale"
                backgroundColor={Colors.green}
                iconColor={Colors.white}
                size={30}
                rounded
              />
              <Text style={[HomeStyles.progressLabel, { marginTop: 10 }]}>4,5 Ton</Text>
              <Text style={HomeStyles.progressValue}>Total Sampah</Text>
            </View>
            <View
              style={[
                HomeStyles.progressSection,
                { marginVertical: 0, marginBottom: 12, height: 120, width: '48%' },
              ]}>
              <IconInfo
                icon="calendar"
                backgroundColor={Colors.green}
                iconColor={Colors.white}
                size={30}
                rounded
              />
              <Text style={[HomeStyles.progressLabel, { marginTop: 10 }]}>30</Text>
              <Text style={HomeStyles.progressValue}>Hari Input</Text>
            </View>
          </View>
          <View style={[GlobalStyles.flexRow, GlobalStyles.flexBetween]}>
            <View
              style={[
                HomeStyles.progressSection,
                { marginVertical: 0, marginBottom: 12, height: 120, width: '48%' },
              ]}>
              <IconInfo
                icon="line-chart"
                backgroundColor={Colors.green}
                iconColor={Colors.white}
                size={30}
                rounded
              />
              <Text style={[HomeStyles.progressLabel, { marginTop: 10 }]}>145 Kg</Text>
              <Text style={HomeStyles.progressValue}>Rata-rata/Hari</Text>
            </View>
            <View
              style={[
                HomeStyles.progressSection,
                { marginVertical: 0, marginBottom: 12, height: 120, width: '48%' },
              ]}>
              <IconInfo
                icon="trophy"
                backgroundColor={Colors.green}
                iconColor={Colors.white}
                size={30}
                rounded
              />
              <Text style={[HomeStyles.progressLabel, { marginTop: 10 }]}>Lainnya</Text>
              <Text style={HomeStyles.progressValue}>Kategori Terbanyak</Text>
            </View>
          </View>

          <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
            <Icon name="bar-chart" size={18} color={Colors.green} />
            <Text style={GlobalStyles.fontSubTitle}>Visualisasi Data</Text>
          </View>
          <DataVisualizationChart />

          <View style={[GlobalStyles.flexRow, { gap: 10 }]}>
            <Icon name="table" size={18} color={Colors.green} />
            <Text style={GlobalStyles.fontSubTitle}>Data Detail</Text>
          </View>
          <DataTable
            data={paginatedData}
            totalPage={Math.ceil(allData.length / ITEMS_PER_PAGE)}
            currentPage={page}
            onPageChange={(newPage) => setPage(newPage)}
          />

          <View style={[GlobalStyles.flexRow, { gap: 10, marginTop: 10 }]}>
            <Icon name="download" size={18} color={Colors.green} />
            <Text style={GlobalStyles.fontSubTitle}>Export Data</Text>
          </View>
          <View
            style={[
              GlobalStyles.flexRow,
              GlobalStyles.flexBetween,
              { backgroundColor: Colors.grayLight, padding: 12, borderRadius: 16 },
            ]}>
            <Button
              title="Export PDF"
              variant="danger"
              icon="download"
              onPress={() => {}}
              style={{
                width: '48%',
                paddingVertical: 12,
              }}
            />
            <Button
              title="Export Excel"
              variant="success"
              icon="download"
              onPress={() => {}}
              style={{
                width: '48%',
                paddingVertical: 12,
                backgroundColor: Colors.green,
              }}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
