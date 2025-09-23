# 🍊 HabitFox - Трекер Привычек

<div align="center">

![HabitFox Screenshot](./assets/screenshots/Снимок%20экрана%202025-09-22%20в%2020.26.01.png)
![HabitFox Screenshot](./assets/screenshots/Снимок%20экрана%202025-09-22%20в%2020.26.21.png)

[![React Native](https://img.shields.io/badge/React_Native-0.72-blue.svg)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org)
[![Firebase](https://img.shields.io/badge/Firebase-10.0-orange.svg)](https://firebase.google.com)

*Создавайте полезные привычки с удовольствием!*

</div>

## 👥 Авторы
Абдулла Гезгиев - @abdullagezgiev

## ✨ Особенности

- ✅ **Отслеживание привычек** с ежедневными напоминаниями
- 📊 **Визуальная статистика** прогресса за неделю/месяц
- 🔐 **Безопасная аутентификация** через Google
- 📱 **Кроссплатформенность** - iOS, Android, Web
- 🎨 **Уютный дизайн** с постельно-оранжевой палитрой

## 🚀 Быстрый старт

## 🛠️ Технологический стек
- Frontend: React Native, TypeScript, Expo
- Backend: Firebase (Auth, Firestore)
- Навигация: Expo Router
- Стили: React Native StyleSheet
- Иконки: Expo Vector Icons


### Предварительные требования
- Node.js 16+
- npm или yarn
- Expo CLI
- Firebase account

## 🔧 Настройка Firebase
- Создайте проект в Firebase Console
- Включите Authentication → Google Sign-in
- Создайте Firestore Database
- Скопируйте конфигурацию в app/services/firebase.ts

typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  // ... остальные параметры
};

### Установка

```bash
# Клонируйте репозиторий
git clone https://github.com/yourusername/habitfox.git
cd habitfox

# Установите зависимости
npm install

# Настройте Firebase
# Скопируйте ваш firebase config в app/services/firebase.ts

# Запустите приложение
npx expo start



