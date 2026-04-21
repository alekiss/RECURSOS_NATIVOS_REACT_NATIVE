import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MediaScreen } from '../screens/MediaScreen';
import { GPSScreen } from '../screens/GPSScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export function TabNavigation() {
  return (
    <Tab.Navigator 
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Mídia') iconName = 'camera';
          else iconName = 'location';
          // @ts-ignore
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Mídia" component={MediaScreen} />
      <Tab.Screen name="Localização" component={GPSScreen} />
    </Tab.Navigator>
  );
}