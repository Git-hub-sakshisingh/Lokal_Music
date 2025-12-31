import React, { useEffect, useState } from 'react'
import { View, FlatList } from 'react-native'
import { defaultStyles } from '@/styles'
import { searchSongs, Song } from '@/api/saavn'
import { SongItem } from '@/components/SongItem'

export const HomeScreen = () => {
  const [songs, setSongs] = useState<Song[]>([])

  useEffect(() => {
    const fetch = async () => {
      const results = await searchSongs('arijit')
      setSongs(results as any)
    }
    fetch()
  }, [])

  return (
    <View style={defaultStyles.container}>
      <FlatList
        data={songs}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <SongItem song={item} />}
      />
    </View>
  )
}
