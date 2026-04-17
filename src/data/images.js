/**
 * High-resolution cat photography via Unsplash.
 * Large width + quality for sharp retina displays.
 */
const u = (photoId) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=2400&q=90`

export const images = {
  homeHero: u('photo-1526336024174-e530642390df'),
  homeSecondary: u('photo-1555685812-c59cdb948374'),
  health: u('photo-1596854407942-f7e4040b3f7f'),
  emergency: u('photo-1513364776144-60967b0f800f'),
  grooming: u('photo-1450778862470fd22a992091'),
  kitten: u('photo-1529774893933-2e1ccc8729c7'),
  boutique: u('photo-1501820488078-5767793948cb'),
  daily: u('photo-1518791841217-8f162f1e1131'),
}
