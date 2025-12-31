import axios from 'axios'

const BASE_URL = 'https://saavn.sumit.co'

export type Song = {
  id: string
  name: string
  url: string
  artists: { primary: { name: string }[] }
  album: { url: string }
}

export type Album = {
  id: string
  name: string
  url: string
}

export type Artist = {
  id: string
  name: string
  url: string
}

export type Playlist = {
  id: string
  name: string
  url: string
}

const fetchAPI = async <T>(endpoint: string, query: string = ''): Promise<T | null> => {
  try {
    const response = await axios.get(`${BASE_URL}${endpoint}?query=${encodeURIComponent(query)}`)
    return response.data
  } catch (err) {
    console.error('API Error:', err)
    return null
  }
}

export const searchSongs = (query: string) => fetchAPI<{ success: boolean; data: { results: Song[] } }>('/api/search/songs', query)
export const searchAlbums = (query: string) => fetchAPI<{ success: boolean; data: { results: Album[] } }>('/api/search/albums', query)
export const searchArtists = (query: string) => fetchAPI<{ success: boolean; data: { results: Artist[] } }>('/api/search/artists', query)
export const searchPlaylists = (query: string) => fetchAPI<{ success: boolean; data: { results: Playlist[] } }>('/api/search/playlists', query)
