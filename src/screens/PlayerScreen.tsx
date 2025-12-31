import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import TrackPlayer, { useProgress, usePlaybackState, State } from 'react-native-track-player';
import { usePlayer } from '@/context/PlayerContext';
import { defaultStyles } from '@/styles';

export const PlayerScreen = () => {
  const { currentTrack } = usePlayer();
  const playbackState = usePlaybackState();
  const { position, duration }: { position: number; duration: number } = useProgress(1000);

  if (!currentTrack)
    return (
      <View style={defaultStyles.container}>
        <Text style={defaultStyles.text}>No song playing</Text>
      </View>
    );

  return (
    <View style={defaultStyles.container}>
      <Text style={defaultStyles.text}>{currentTrack.title}</Text>
      <Text style={{ color: '#aaa' }}>
        Duration: {Math.floor(position)} / {Math.floor(duration)}
      </Text>

      <TouchableOpacity
        onPress={() =>
          playbackState === State.Playing as any? TrackPlayer.pause() : TrackPlayer.play()
        }
      >
        <Text style={{ color: 'red' }}>
          {playbackState === State.Playing as any ? 'Pause' : 'Play'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
