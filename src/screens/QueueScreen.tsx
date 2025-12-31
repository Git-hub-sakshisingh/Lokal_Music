import React from 'react'
import { View, FlatList, Text, TouchableOpacity } from 'react-native'
import { usePlayer } from '@/context/PlayerContext'
import { defaultStyles } from '@/styles'

export const QueueScreen = () => {
  const { queue, playTrack } = usePlayer()

  return (
    <View style={defaultStyles.container}>
      <FlatList
        data={queue}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => playTrack(item)} style={{ padding: 12 }}>
            <Text style={{ color: '#fff' }}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}
