import { StyleSheet } from 'react-native';
import { Colors } from './colors';

export const habitStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    margin: 10,
    padding: 16,
    borderRadius: 16, 
    // Мягкие тени для iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: 'transparent',
    // Тень для Android
    elevation: 3,
  },
  completedCard: {
    borderColor: Colors.success,
    backgroundColor: '#f0fff4',
  },
  habitTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  completeButton: {
    backgroundColor: Colors.primary,
    padding: 10,
    borderRadius: 10, 
    marginTop: 10,
    minWidth: 100,
  },
  completedButton: {
    backgroundColor: Colors.success,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
  },
});

export const formStyles = StyleSheet.create({
  formContainer: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16, // Закругленный контейнер
    // Мягкие тени
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.primaryLight,
    backgroundColor: '#FFF9F3',
    padding: 12,
    borderRadius: 12, // Закругленные инпуты
    marginBottom: 12,
    color: Colors.text,
  },
  addButton: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 20, // Сильно закругленная кнопка
  },
  addButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
  },
});