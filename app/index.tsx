import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, ScrollView, Alert, Platform, TouchableOpacity, Linking } from 'react-native';
import { auth, googleProvider } from './services/firebase';
import { GoogleAuthProvider, signInAnonymously, signInWithCredential, signInWithPopup, signOut, signInWithRedirect, getRedirectResult, onAuthStateChanged, User } from 'firebase/auth';
import { useAuth } from './hooks/useAuth';
import LoadingSpinner from './components/LoadingSpinner';
import HabitForm from './components/HabitForm';
import HabitList from './components/HabitList';
import ProgressChart from './components/ProgressChart';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import HabitManager from './components/HabitManager';
import { Colors } from './styles/colors';
import { habitStyles, formStyles } from './styles/habits';
import { router } from 'expo-router';


WebBrowser.maybeCompleteAuthSession();

const WEB_CLIENT_ID = '1:689244588337:ios:e9df8d4b35a1649a528810'

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // 1. Обработка результата redirect
  // useEffect(() => {
  //   const handleRedirectResult = async () => {
  //     try {
  //       if (Platform.OS === 'web') {
  //         const result = await getRedirectResult(auth);
  //         if (result) {
  //           console.log('Успешный вход после redirect!', result.user);
  //           setUser(result.user);
  //         }
  //       }
  //     } catch (error) {
  //       console.error('Ошибка при обработке redirect:', error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   handleRedirectResult();
  // }, []);
  useEffect(() => {
  // Для нативных приложений просто проверяем состояние аутентификации
    if (Platform.OS !== 'web') {
      setLoading(false); // Пропускаем redirect обработку
      return; 
    }

    const handleRedirectResult = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result) {
          setUser(result.user);
        }
      } catch (error) {
        console.error('Ошибка redirect:', error);
      } finally {
        setLoading(false);
      }
    };

    handleRedirectResult();
  }, []);

  // 2. Слежка за изменением состояния аутентификации
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // const handleLogin = async () => {
  //   try {
  //     if (Platform.OS === 'web') {
  //       const result = await signInWithPopup(auth, googleProvider);
  //       setUser(result.user);
  //     } else {
  //       Alert.alert('Используйте веб-версию для входа');
  //     }
  //   } catch (error) {
  //     console.error('Error signing in:', error);
  //     Alert.alert('Ошибка', 'Не удалось войти');
  //   }
  // };

  // app/index.tsx
const handleLogin = async () => {
  try {
    if (Platform.OS === 'web') {
      // Веб-версия - работает идеально
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
    } else {
      // Для iOS - временное решение
      Alert.alert(
        'Мобильное приложение', 
        'Скачайте приложение для полного функционала.\n\nДля тестирования используйте веб-версию:',
        [
          {
            text: 'Открыть веб-версию',
            onPress: () => Linking.openURL('http://localhost:19006')
          },
          { text: 'OK' }
        ]
      );
    }
  } catch (error) {
    console.error('Error signing in:', error);
  }
};

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      Alert.alert('Успех', 'Вы вышли из системы');
    } catch (error) {
      console.error('Ошибка выхода:', error);
      Alert.alert('Ошибка', 'Не удалось выйти');
    }
  };

 if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Загрузка...</Text>
      </View>
    );
  }

  return (
     <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🦊 Трекер Привычек</Text>

        
        {user ? (
          // Пользователь вошел  
          <View>
            <Text style={styles.welcomeText}>
              Добро пожаловать, {user.displayName}!
            </Text>
            <TouchableOpacity style={styles.button} onPress={handleLogout}>
              <Text style={styles.buttonText}>Выйти</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Пользователь не вошел
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Войти с помощи Google</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Показываем привычки только когда пользователь вошел */}
      {user && (
        <HabitManager userId={user.uid}/>
      )}  
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    marginTop: 'auto',
  },
  header: {
    backgroundColor: Colors.primary,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  welcomeText: {
    color: Colors.surface,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 15,
    margin: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
  guestText: {},
  statsButton: {},
  statsButtonText: {},
});