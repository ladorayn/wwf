// components/DataVisualizationChart.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions, StyleSheet } from 'react-native';
import { BarChart, PieChart, LineChart } from 'react-native-chart-kit';
import { Colors } from '@/constant/colors';
import { Icon } from './Icon';

const screenWidth = Dimensions.get('window').width - 40;

export const DataVisualizationChart = () => {
  const [chartType, setChartType] = useState<'Bar' | 'Pie' | 'Trend'>('Bar');

  const barData = {
    labels: ['Plastik', 'Organik', 'Logam', 'Kaca', 'Lainnya', 'Kertas'],
    datasets: [
      {
        data: [480, 390, 400, 480, 490, 340],
      },
    ],
  };

  const pieData = [
    {
      name: 'Per Kategori',
      population: 60,
      color: Colors.green,
      legendFontColor: Colors.grayDark,
      legendFontSize: 13,
    },
    {
      name: 'Gelondongan',
      population: 40,
      color: Colors.greenDark,
      legendFontColor: Colors.grayDark,
      legendFontSize: 13,
    },
  ];

  const trendData = {
    labels: ['Rab, 8 Okt', 'Kam, 9 Okt', 'Jum, 10 Okt', 'Sab, 11 Okt', 'Min, 12 Okt'],
    datasets: [
      {
        data: [150, 200, 180, 190, 140],
        strokeWidth: 2,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: Colors.white,
    backgroundGradientFrom: Colors.white,
    backgroundGradientTo: Colors.white,
    decimalPlaces: 0,
    color: (opacity = 1) => Colors.green,
    labelColor: (opacity = 1) => Colors.grayDark,
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: Colors.green,
    },
    propsForLabels: {
      fontFamily: 'Poppins-Medium',
      fontSize: 11,
      fill: Colors.grayDark,
    },
  };

  return (
    <View style={styles.card}>
      <View style={{ alignItems: 'center' }}>
        {chartType === 'Bar' && (
          <BarChart
            data={barData}
            width={screenWidth}
            height={250}
            fromZero
            yAxisLabel=""
            yAxisSuffix=""
            showValuesOnTopOfBars
            chartConfig={chartConfig}
            style={{ borderRadius: 10 }}
          />
        )}

        {chartType === 'Pie' && (
          <PieChart
            data={pieData}
            width={screenWidth}
            height={250}
            accessor="population"
            backgroundColor="transparent"
            chartConfig={chartConfig}
            paddingLeft="10"
            center={[5, 0]}
            absolute
          />
        )}

        {chartType === 'Trend' && (
          <LineChart
            data={trendData}
            width={screenWidth}
            height={250}
            chartConfig={chartConfig}
            bezier
            style={{ borderRadius: 10 }}
          />
        )}
      </View>

      <View style={styles.toggleRow}>
        {['Bar', 'Pie', 'Trend'].map((type) => (
          <TouchableOpacity
            key={type}
            onPress={() => setChartType(type as any)}
            style={[styles.toggleBtn, chartType === type && styles.toggleBtnActive]}>
            <Icon
              name={type === 'Bar' ? 'bar-chart' : type === 'Pie' ? 'pie-chart' : 'line-chart'}
              size={14}
              color={chartType === type ? Colors.white : Colors.grayDark}
            />
            <Text style={[styles.toggleText, chartType === type && styles.toggleTextActive]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    marginLeft: 6,
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: Colors.green,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.grayLight,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 5,
  },
  toggleBtnActive: {
    backgroundColor: Colors.green,
    borderColor: Colors.green,
  },
  toggleText: {
    marginLeft: 6,
    color: Colors.grayDark,
    fontFamily: 'Poppins-Medium',
  },
  toggleTextActive: {
    color: Colors.white,
  },
});
