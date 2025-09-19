import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert } from 'react-native';
import { habitsAPI } from '../services/firebase';
import { Habit } from '../types';
import HabitForm from './HabitForm';
import HabitList from './HabitList';

interface HabitManagerProps {
  userId: string;
}

const HabitManager: React.FC<HabitManagerProps> = ({ userId }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    // Подписываемся на обновления привычек пользователя
    const unsubscribe = habitsAPI.getUserHabits(userId, (userHabits: React.SetStateAction<Habit[]>) => {
      setHabits(userHabits);
      setLoading(false);
    });

    return unsubscribe;
  }, [userId]);

  const handleAddHabit = async (habitData: Omit<Habit, 'id' | 'userId'>) => {
    try {
      await habitsAPI.addHabit({
        ...habitData,
        userId,
        completedDates: [],
        createdAt: new Date()
      });
    } catch (error) {
      console.error('Ошибка добавления привычки:', error);
      Alert.alert('Ошибка', 'Не удалось добавить привычку');
    }
  };

  if (loading) {
    return (
      <View style={{ padding: 20 }}>
        <ActivityIndicator size="large" />
        <Text>Загрузка привычек...</Text>
      </View>
    );
  }

  return (
    <View>
      <HabitForm onSubmit={handleAddHabit} userId={userId} onHabitAdded={function (): void {
              throw new Error('Function not implemented.');
          } } />
      <HabitList 
              habits={habits}
              onUpdateHabit={habitsAPI.updateHabit}
              onDeleteHabit={habitsAPI.deleteHabit} userId={userId}      />
    </View>
  );
};

export default HabitManager;