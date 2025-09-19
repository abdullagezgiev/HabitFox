import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Habit } from '../types';
import { collection, query, where, onSnapshot, updateDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { habitStyles } from '../styles/habits';

interface HabitListProps {
  userId: string;
  habits: Habit[];
  onUpdateHabit: (habitId: string, updates: Partial<Habit>) => Promise<void>;
  onDeleteHabit: (habitId: string) => Promise<void>;
}

const HabitList: React.FC<HabitListProps> = ({ userId, 
  onUpdateHabit, 
  onDeleteHabit 
 }) => {
  const [habits, setHabits] = useState<Habit[]>([]);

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
            <TouchableOpacity style={habitStyles.completeButton}>
              <Text style={habitStyles.buttonText}>Выполнено</Text>
            </TouchableOpacity>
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
});

export default HabitList;