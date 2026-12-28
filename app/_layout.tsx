
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#142D4E',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        contentStyle: {
          backgroundColor: '#F4F7FB',
        },
      }}
    >
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="book-details"
        options={{
          title: 'Book Details',
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="edit-book"
        options={{
          title: 'Edit Book',
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="+not-found"
        options={{
          title: 'Page Not Found',
        }}
      />
    </Stack>
  );
}
