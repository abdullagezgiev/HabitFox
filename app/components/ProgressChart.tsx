import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Habit } from '../types';

interface ProgressChartProps {
  habits: Habit[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ habits = [] }) => {
  const today = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter(habit => 
    habit.completedDates?.includes(today)
  ).length;

  const completionRate = habits.length > 0 
    ? Math.round((completedToday / habits.length) * 100) 
    : 0;

  // const today = new Date().toISOString().split('T')[0];
  // const completedToday = habits.filter(habit => 
  //   habit.completedDates.includes(today)
  // ).length;

  // const completionRate = habits.length > 0 
  //   ? Math.round((completedToday / habits.length) * 100) 
  //   : 0;

  return (
     <View style={chartStyles.container}>
      <Text style={chartStyles.title}>Прогресс за сегодня</Text>
      <View style={chartStyles.progressContainer}>
        <View style={chartStyles.progressBar}>
          <View 
            style={[
              chartStyles.progressFill, 
              { width: `${completionRate}%` }
            ]} 
          />
        </View>
        <Text style={chartStyles.progressText}>{completionRate}%</Text>
      </View>
      <Text style={chartStyles.subtitle}>
        {completedToday} из {habits.length} привычек выполнено сегодня
      </Text>
    </View>
  );
};

const chartStyles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {},
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4caf50',
  },
  progressText: {
    fontWeight: 'bold',
  },
});

export default ProgressChart;