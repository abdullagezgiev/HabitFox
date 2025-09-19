import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Habit } from '../types';

interface ProgressChartProps {
  habits: Habit[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ habits }) => {
  const completedToday = habits.filter(habit => {
    const today = new Date().toISOString().split('T')[0];
    return habit.completedDates.includes(today);
  }).length;

  const completionRate = habits.length > 0 
    ? Math.round((completedToday / habits.length) * 100) 
    : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Прогресс за сегодня</Text>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${completionRate}%` }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>{completionRate}%</Text>
      </View>
      <Text>{completedToday} из {habits.length} привычек выполнено сегодня</Text>
    </View>
  );
};

const styles = StyleSheet.create({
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