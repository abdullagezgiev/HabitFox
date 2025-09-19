import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import { Habit } from '../types';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../services/firebase';
import { formStyles } from '../styles/habits';
import { Colors } from '../styles/colors';
import { useAuth } from '../hooks/useAuth';


interface HabitFormProps {
  userId: string;
  onHabitAdded: () => void;
  onSubmit: (habitData: Omit<Habit, 'id' | 'userId'>) => Promise<void>;
}
// userId, onHabitAdded
// onSubmit

const HabitForm: React.FC<HabitFormProps> = ({ onSubmit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const { user } = useAuth();

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Ошибка', 'Название привычки не может быть пустым');
      return;
    }

    if (!user) {
      Alert.alert('Ошибка', 'Пользователь не авторизован');
      return;
    }

    const newHabit: Omit<Habit, 'id'> = {
      title,
      description,
      frequency,
      completedDates: [],
      userId: user.uid,      
      createdAt: new Date(),
      // userId: ''
    };

    try {
      await addDoc(collection(db, 'habits'), newHabit);
      setTitle('');
      setDescription('');
      setFrequency('daily');
      onHabitAdded();
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось добавить привычку');
    }
  };

  return (
    <View style={formStyles.formContainer}>
      <TextInput
        style={formStyles.input}
        placeholder="Название привычки"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={formStyles.input}
        placeholder="Описание (необязательно)"
        value={description}
        onChangeText={setDescription}
      />
      <TouchableOpacity style={formStyles.addButton} onPress={handleSubmit}>
        <Text style={formStyles.addButtonText}>Добавить привычку</Text>
      </TouchableOpacity>
      {/* <Button title="Добавить привычку" onPress={handleSubmit} /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 10,
    borderRadius: 4,
  },
});

export default HabitForm;

function onHabitAdded() {
  throw new Error('Function not implemented.');
}
