import { Stack } from 'expo-router';
import Colors from '../../src/constants/colors';

export default function ReportsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: Colors.cardBackground },
        headerTitleStyle: { fontWeight: '700', color: Colors.textPrimary },
        contentStyle: { backgroundColor: Colors.background },
        animation: 'slide_from_right',
      }}
    />
  );
}
