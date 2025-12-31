import { useEffect, useState } from 'react'
import { View, FlatList, Text, TouchableOpacity } from 'react-native'
import { defaultStyles } from '@/styles'
import { searchSongs, Song } from '@/api/saavn'

export default function HomeScreen() {
  const [songs, setSongs] = useState<Song[]>([])

  useEffect(() => {
    const fetchSongs = async () => {
      const res = await searchSongs('arijit')
      if (res?.success) {
        setSongs(res.data.results)
      }
    }
    fetchSongs()
  }, [])

  return (
    <View style={defaultStyles.container}>
      <FlatList
        data={songs}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={{ padding: 16 }}>
            <Text style={{ color: '#fff', fontSize: 16 }}>{item.name}</Text>
            <Text style={{ color: '#aaa', fontSize: 12 }}>
              {item.artists.primary.map(a => a.name).join(', ')}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}
