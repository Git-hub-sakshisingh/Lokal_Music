import React from 'react'
import { Tabs } from 'expo-router'

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarStyle: { backgroundColor: '#000' }, headerShown: false }}>
      <Tabs.Screen name="songs/index" options={{ title: 'Songs' }} />
      <Tabs.Screen name="player" options={{ title: 'Player' }} />
      <Tabs.Screen name="queue" options={{ title: 'Queue' }} />
    </Tabs>
  )
}
