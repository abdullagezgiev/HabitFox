// app/styles/colors.ts
export const Colors = {
  // Основные цвета
  primary: '#FF9F66',     // Постельно-оранжевый
  primaryLight: '#FFB88C', // Светлый оттенок
  primaryDark: '#E67F4D',  // Тёмный оттенок
  
  // Дополнительные цвета
  background: '#FFF5EB',   // Кремовый фон
  surface: '#FFFFFF',      // Белый для карточек
  text: '#2D3436',         // Тёмно-серый текст
  textSecondary: '#636E72', // Серый второстепенный текст
  accent: '#6C5CE7',       // Фиолетовый акцент
  success: '#00B894',      // Зелёный для успеха
  error: '#D63031',        // Красный для ошибок
  
  // Градиенты
  gradient: ['#FF9F66', '#FFB88C'],
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  }
};

export const BorderRadius = {
  small: 8,
  medium: 12,
  large: 16,
  xlarge: 24,
  circle: 100, // Для полностью круглых элементов
}