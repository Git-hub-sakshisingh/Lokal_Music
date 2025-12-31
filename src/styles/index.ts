import { StyleSheet } from 'react-native'
import { colors, fontSize } from '@/constants/token'

export const defaultStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  text: {
    color: colors.text,
    fontSize: fontSize.base,
  },
})

export const utilsStyles = StyleSheet.create({})
