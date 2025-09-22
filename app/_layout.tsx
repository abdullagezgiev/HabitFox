import { router, Stack } from "expo-router";
import { TouchableOpacity, Text } from "react-native";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Мои привычки',
          headerRight: () => (
            <TouchableOpacity onPress={() => router.push('/statistics')}>
              <Text style={{ color: '#FF9F66', marginRight: 16 }}>Статистика</Text>
            </TouchableOpacity>
          ), 
        }}
      />
      <Stack.Screen
        name='statistics'
        options={{
          title: 'Статистика',
          presentation: 'modal', 
        }}
      />
    </Stack>
  );
}
