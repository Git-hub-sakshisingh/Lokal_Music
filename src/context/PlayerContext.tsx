import React, { createContext, useContext, useEffect, useState } from 'react'
import TrackPlayer, { State, Track, Event, Capability, AppKilledPlaybackBehavior } from 'react-native-track-player'
import { Song } from '@/api/saavn'

type PlayerContextType = {
  currentTrack: Track | null
  queue: Song[]
  playTrack: (song: Song) => void
  setQueue: (songs: Song[]) => void
}

const PlayerContext = createContext<PlayerContextType>({} as PlayerContextType)

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [queue, setQueueState] = useState<Song[]>([])

    useEffect(() => {
  const setup = async () => {
    try {
      await TrackPlayer.setupPlayer()

      await TrackPlayer.updateOptions({
        stopWithApp: false,
        capabilities: [
          Capability.Play,
          Capability.Pause,
          Capability.SkipToNext,
          Capability.SkipToPrevious,
        ],
      }as any)
    } catch (error) {
      console.error('TrackPlayer setup error:', error)
    }
  }

  setup()
}, [])


  const playTrack = async (song: Song) => {
    await TrackPlayer.reset()
    await TrackPlayer.add({
      id: song.id,
      url: song.url,
      title: song.name,
      artist: song.artists.primary.map(a => a.name).join(', '),
    })
    await TrackPlayer.play()
    setCurrentTrack({
      id: song.id,
      url: song.url,
      title: song.name,
      artist: song.artists.primary.map(a => a.name).join(', '),
    })
  }

  const setQueue = (songs: Song[]) => {
    setQueueState(songs)
  }

  return (
    <PlayerContext.Provider value={{ currentTrack, queue, playTrack, setQueue }}>
      {children}
    </PlayerContext.Provider>
  )
}

export const usePlayer = () => useContext(PlayerContext)
