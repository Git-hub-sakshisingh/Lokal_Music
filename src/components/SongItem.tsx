import React from 'react'
import { TouchableOpacity, Text, View } from 'react-native'
import { Song } from '@/api/saavn'
import { usePlayer } from '@/context/PlayerContext'
import { defaultStyles } from '@/styles'

type Props = {
  song: Song
}

export const SongItem: React.FC<Props> = ({ song }) => {
  const { playTrack } = usePlayer()

  return (
    <TouchableOpacity onPress={() => playTrack(song)} style={{ padding: 12, borderBottomWidth: 1, borderColor: '#333' }}>
      <Text style={{ color: '#fff', fontSize: 16 }}>{song.name}</Text>
      <Text style={{ color: '#aaa', fontSize: 12 }}>{song.artists.primary.map(a => a.name).join(', ')}</Text>
    </TouchableOpacity>
  )
}
