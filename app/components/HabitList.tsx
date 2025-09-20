import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Habit } from '../types';
import { collection, query, where, onSnapshot, updateDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { habitStyles } from '../styles/habits';
import { Colors } from '../styles/colors';

interface HabitListProps {
  userId: string;
  habits: Habit[];
  onUpdateHabit: (habitId: string, updates: Partial<Habit>) => Promise<void>;
  onDeleteHabit: (habitId: string) => Promise<void>;
}

const HabitList: React.FC<HabitListProps> = ({ userId, onUpdateHabit, onDeleteHabit }) => {
  const [habits, setHabits] = useState<Habit[]>([]);

  const handleDelete = async (habitId: string) => {
    try {
      await onDeleteHabit(habitId);
      Alert.alert('Успех', 'Привычка удалена');
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось удалить привычку');
    }
  };

  useEffect(() => {
    const q = query(collection(db, 'habits'), where('userId', '==', userId));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const habitsData: Habit[] = [];
      querySnapshot.forEach((doc) => {
        habitsData.push({ id: doc.id, ...doc.data() } as Habit);
      });
      setHabits(habitsData);
    });

    return unsubscribe;
  }, [userId]);

  const toggleHabitCompletion = async (habit: Habit) => {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const completedDates = habit.completedDates.includes(today)
      ? habit.completedDates.filter(date => date !== today)
      : [...habit.completedDates, today];

    try {
      await updateDoc(doc(db, 'habits', habit.id!), { completedDates });
    } catch (error) {
      console.error('Error updating habit:', error);
    }
  };

  const isTodayCompleted = (habit: Habit) => {
    const today = new Date().toISOString().split('T')[0];
    return habit.completedDates.includes(today);
  };

  const handleComplete = async (habit: Habit) => {
    const today = new Date().toISOString().split('T')[0];
    const isCompleted = isTodayCompleted(habit);

    try {
      if (isCompleted) {
        // Убираем отметку о выполнении
        await onUpdateHabit(habit.id!, {
          completedDates: habit.completedDates.filter(date => date !== today)
        });
      } else {
        // Добавляем отметку о выполнении
        await onUpdateHabit(habit.id!, {
          completedDates: [...habit.completedDates, today]
        });
      }
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось обновить привычку');
    }
  };

  const renderHabit = ({ item }: { item: Habit }) => (
    <TouchableOpacity 
      style={[styles.habitItem, isTodayCompleted(item) && styles.completedHabit]}
      onPress={() => toggleHabitCompletion(item)}
    >
      <Text style={styles.habitTitle}>{item.title}</Text>
      <Text style={styles.habitDescription}>{item.description}</Text>
      <Text style={styles.completionText}>
        {isTodayCompleted(item) ? 'Выполнено сегодня' : 'Не выполнено сегодня'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={habits}
        renderItem={({ item }) => (
          <View style={habitStyles.card}>
            <Text style={habitStyles.habitTitle}>{item.title}</Text>
            <Text>{item.description}</Text>
            
            <View style={[
              habitStyles.card,
              isTodayCompleted(item) && habitStyles.completedCard
            ]}>
              {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}> */}
              <TouchableOpacity style={[
                habitStyles.completeButton,
                isTodayCompleted(item) && habitStyles.completedButton
              ]} 
              onPress={() => handleComplete(item)}>
                <Text style={habitStyles.buttonText}>
                  {isTodayCompleted(item) ? '✓ Выполнено' : 'Выполнено'}                  
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[habitStyles.completeButton, { backgroundColor: '#ff4444' }]}
                 onPress={() => handleDelete(item.id!)}>
                  <Text style={habitStyles.buttonText}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>  
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  habitItem: {
    padding: 16,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  completedHabit: {
    backgroundColor: '#e0f7fa',
  },
  habitTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  habitDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  completionText: {
    marginTop: 8,
    fontStyle: 'italic',
  },
  buttonText: {}
});

export default HabitList;