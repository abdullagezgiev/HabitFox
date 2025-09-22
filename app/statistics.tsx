import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAuth } from './hooks/useAuth';
import ProgressChart from './components/ProgressChart';

export default function StatisticsScreen() {
  const { user } = useAuth();
  const [habits, setHabits] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  const today = new Date().toISOString().split('T')[0];

  // Функция для расчета общего прогресса
  const calculateOverallProgress = (habitsArray: any[]) => {
    if (!habitsArray || habitsArray.length === 0) return 0;
    
    const totalCompletion = habitsArray.reduce((sum, habit) => {
      return sum + (habit.completedDates?.length || 0);
    }, 0);
    
    const maxPossible = habitsArray.length * 30; // Предположим 30 дней
    return Math.round((totalCompletion / maxPossible) * 100);
  };

  // Загрузка привычек пользователя
  React.useEffect(() => {
    if (user) {
      const loadHabits = async () => {
        try {
          // Временные данные для тестирования
          const mockHabits = [
            {
              id: '1',
              title: 'Утренняя зарядка',
              completedDates: [today, '2024-01-20', '2024-01-19'],
              userId: user.uid
            },
            {
              id: '2', 
              title: 'Чтение книги',
              completedDates: [today],
              userId: user.uid
            }
          ];
          setHabits(mockHabits);
          
          // Позже замените на реальную загрузку:
          // const userHabits = await habitsAPI.getUserHabits(user.uid);
          // setHabits(userHabits);
        } catch (error) {
          console.error('Ошибка загрузки привычек:', error);
        } finally {
          setLoading(false);
        }
      };
      loadHabits();
    }
  }, [user]);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Загрузка статистики...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📈 Статистика привычек</Text>
      
      <ProgressChart habits={habits || []} />
      
      {/* Дополнительная статистика с проверками */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Общая статистика</Text>
        <Text>Всего привычек: {habits?.length || 0}</Text>
        <Text>Выполнено сегодня: {(habits || []).filter(h => 
          h.completedDates?.includes(today)
        ).length}</Text>
        <Text>Общий прогресс: {calculateOverallProgress(habits)}%</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5EB',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#2D3436',
  },
  statsContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    marginTop: 20,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
});


// import { View, Text, ScrollView, StyleSheet } from 'react-native'
// import React, { useState } from 'react'
// import { useAuth } from './hooks/useAuth'
// import { Habit } from './types';
// import { habitsAPI } from './services/firebase';
// import ProgressChart from './components/ProgressChart';

// export default function StatisticsScreen() {
//     const { user } = useAuth();
//     const [habits, setHabits] = useState<Habit[]>([]);
//     const [loading, setLoading] = useState(true);

//     React.useEffect(() => {
//         if (user) {
//             const loadHabits = async () => {
//                 try {
//                     // Логика загрузки привычек
//                     const userHabits = await habitsAPI.getUserHabits(user.uid);
//                     setHabits(userHabits);
//                 } catch (error) {
//                     console.error('Ошибка загрузки привычек:', error);
//                 } finally {
//                     setLoading(false);
//                 }
//             };
//             loadHabits();
//         }
//     }, [user]);

//     if (loading) {
//         return (
//             <View style={styles.container}>
//                 <Text>Загрузка статистики...</Text>
//             </View>
//         );
//     }

//     function calculateOverallProgress(habits: Habit[]): React.ReactNode {
//         throw new Error('Function not implemented.');
//     }

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>📈 Статистика привычек</Text>

//       <ProgressChart habits={habits}/>

//       <View style={styles.statsContainer}>
//         <Text style={styles.statsTitle}>Общая статистика</Text>
//         <Text>Всего привычек: {habits?.length || 0}</Text>
//         <Text>Выполнено сегодня: {habits?.filter(h => h.completedDates.includes(today)).length || 0}</Text>
//         <Text>Общий прогресс: {calculateOverallProgress(habits || [])}%</Text>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#FFF5EB',
//         padding: 16,
//     },
//     title: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         textAlign: 'center',
//         marginVertical: 20,
//         color: '#2D3436',
//     },
//     statsContainer: {
//         backgroundColor: 'white',
//         padding: 16,
//         borderRadius:16,
//         marginTop: 20,
//         shadowColor: '#000',
//         shadowOffset: {
//             width: 0,
//             height: 2
//         },  
//         shadowOpacity: 0.1,
//         shadowRadius: 4,
//         elevation: 3,
//     },
//     statsTitle: {
//         fontSize: 18,
//         fontWeight: '600',
//         marginBottom: 10,
//     },
// });