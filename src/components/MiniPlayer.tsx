import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import TrackPlayer, { Event, State } from 'react-native-track-player'
import { colors } from '@/constants/token'
import { usePlayer } from '@/context/PlayerContext'

export const MiniPlayer: React.FC = () => {
  const { currentTrack } = usePlayer()
  const [playbackState, setPlaybackState] = useState<State>(State.None)

  useEffect(() => {
    const fetchState = async () => {
      const state = await TrackPlayer.getState()
      setPlaybackState(state)
    }
    fetchState()

    const listener = TrackPlayer.addEventListener('playback-state' as any, (event: { state: State }) => {
  setPlaybackState(event.state)
})


    return () => listener.remove()
  }, [])

  if (!currentTrack) return null

  const togglePlayPause = async () => {
    if (playbackState === State.Playing) {
      await TrackPlayer.pause()
    } else {
      await TrackPlayer.play()
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{currentTrack.title}</Text>
      <TouchableOpacity onPress={togglePlayPause} style={styles.button}>
        <Text style={styles.buttonText}>
          {playbackState === State.Playing ? 'Pause' : 'Play'}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  title: {
    flex: 1,
    color: colors.text,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  buttonText: {
    color: colors.background,
    fontWeight: 'bold',
  },
})
