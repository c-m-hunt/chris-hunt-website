import setlistData from '../../public/data/setlist.json'
import type { SetlistData } from '../types/setlist'
import artistImages from './artist-images.json'

export const setlist = setlistData as SetlistData

// The daily refresh writes null pictures when its Spotify lookup fails. These are
// the last good ones. They win over the data so that corrected entries stay correct
// ("Liam Gallagher John Squire" matches a different band on Spotify).
const KNOWN_IMAGES: Record<string, string> = artistImages

export function artistImage(gig: { artist: string; artistImageUrl: string | null }) {
  return KNOWN_IMAGES[gig.artist] ?? gig.artistImageUrl
}
