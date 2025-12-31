import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Stack } from 'expo-router'
import { PlayerProvider } from '@/context/PlayerContext'
import { MiniPlayer } from '@/components/MiniPlayer'

export default function AppLayout() {
  return (
    <SafeAreaProvider>
      <PlayerProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
        <MiniPlayer />
      </PlayerProvider>
    </SafeAreaProvider>
  )
}
