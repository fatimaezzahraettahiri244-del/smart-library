
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <TextIcon icon="⌂" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="two"
        options={{
          title: 'Catalogue',
          tabBarIcon: ({ color, size }) => (
            <TextIcon icon="▤" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="three"
        options={{
          title: 'My Loans',
          tabBarIcon: ({ color, size }) => (
            <TextIcon icon="▣" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="add-book"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

function TextIcon({
  icon,
  color,
  size,
}: {
  icon: string;
  color: string;
  size: number;
}) {
  return (
    <Text
      style={{
        color,
        fontSize: size,
        fontWeight: 'bold',
      }}
    >
      {icon}
    </Text>
  );
}

import { Text } from 'react-native';

