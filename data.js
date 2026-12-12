/**
 * YARISSAH — Editable Site Content
 * ------------------------------------------------------------
 * Populated with Yarissah's real Spotify artist link, bio, and
 * 14 embedded Spotify singles. Swap in YouTube/Apple Music links
 * and her lyrics for each song below.
 */

window.YARISSAH_DATA = {
  // Set to false once all tracks have embeds (or to hide empty embed slots)
  showEmbedPlaceholders: false,

  artist: {
    name: "Yarissah",
    tagline: "Country Songwriter & Vocalist",
    vocalProfile: "F Major · Country & Modern Americana",
    heroHeadline: "Honest stories, sung in warm F Major",
    heroSubcopy:
      "Original human-written poetry and country songs brought to life—beginning with early AI-vocalist demos and evolving into Yarissah’s own voice.",
    contactEmail: "yarrisahmusic@gmail.com",
    location: "Independent · Country & Americana",
    streamingLinks: [
      {
        label: "Spotify",
        url: "https://open.spotify.com/artist/3x8R9mf2uQfUphqxnd7E7t",
        handle: "Listen on Spotify"
      },
      {
        label: "YouTube",
        url: "https://www.youtube.com/@Yarissah",
        handle: "@Yarissah"
      },
      {
        label: "Apple Music",
        url: "https://music.apple.com/us/artist/yarissah/6837405742",
        handle: "Listen on Apple Music"
      }
    ],
    socialLinks: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/yarissahmusic",
        handle: "@yarissahmusic"
      },
      {
        label: "TikTok",
        url: "https://www.tiktok.com/@yarrisah_music",
        handle: "@yarrisah_music"
      },
      {
        label: "Facebook",
        url: "https://www.facebook.com/yarissahmusic/",
        handle: "yarissahmusic"
      }
    ]
  },

  /**
   * vocalType:
   *   "yarissah" -> Recorded with Yarissah's own human vocals
   *   "early-ai" -> Earlier release featuring an AI vocalist (human lyrics)
   *
   * embedUrl examples (paste into any track's embedUrl field):
   *   Spotify: "https://open.spotify.com/embed/track/YOUR_TRACK_ID?utm_source=generator&theme=0"
   *   YouTube: "https://www.youtube.com/embed/YOUR_VIDEO_ID"
   *   Apple:   "https://embed.music.apple.com/us/album/..."
   */
  tracks: [
    {
      id: "where-i-belong-original-vocals",
      title: "Where I Belong — Original Vocals Version",
      year: "2026",
      key: "F Major",
      duration: "2:58",
      vocalType: "yarissah",
      vocalLabel: "Yarissah Vocals",
      productionNote: "Human poetry & Yarissah’s own vocals · AI-generated instrumental backing",
      story: "Yarissah’s own vocal recording of “Where I Belong,” bringing her original poetry into her warm F Major voice.",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/4N4FsDT8CkeGUUuVJTBNpc?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/4N4FsDT8CkeGUUuVJTBNpc",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Where I Belong" in data.js.`
    },
    {
      id: "may-your-holidays-be-golden-original-vocals",
      title: "May Your Holidays Be Golden — Original Vocals",
      year: "2026",
      key: "F Major",
      duration: "2:53",
      vocalType: "yarissah",
      vocalLabel: "Yarissah Vocals",
      productionNote: "Human poetry & Yarissah’s own vocals · AI-generated instrumental backing",
      story: "Yarissah’s own vocal recording of her warm holiday single “May Your Holidays Be Golden.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/4Mifkz63mmorNKkGZK4oCJ?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/4Mifkz63mmorNKkGZK4oCJ",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "May Your Holidays Be Golden" in data.js.`
    },
    {
      id: "mend-my-broken-heart-original-vocals",
      title: "Mend My Broken Heart — Original Vocals Version",
      year: "2026",
      key: "F Major",
      duration: "4:09",
      vocalType: "yarissah",
      vocalLabel: "Yarissah Vocals",
      productionNote: "Human poetry & Yarissah’s own vocals · AI-generated instrumental backing",
      story: "Yarissah singing her own heartfelt ballad “Mend My Broken Heart.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/3DWfW4YdK07GxAkkLhUghZ?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/3DWfW4YdK07GxAkkLhUghZ",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Mend My Broken Heart" in data.js.`
    },
    {
      id: "still-in-this-skin-original-vocals",
      title: "Still In This Skin — Original Vocals Version",
      year: "2026",
      key: "F Major",
      duration: "3:19",
      vocalType: "yarissah",
      vocalLabel: "Yarissah Vocals",
      productionNote: "Human poetry & Yarissah’s own vocals · AI-generated instrumental backing",
      story: "Yarissah’s own vocal recording of “Still In This Skin.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/34TAEs7qR0Nt2VMA1DQJbE?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/34TAEs7qR0Nt2VMA1DQJbE",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Still In This Skin" in data.js.`
    },
    {
      id: "brick-by-brick-original-vocals",
      title: "Brick by Brick — Original Vocals Version",
      year: "2026",
      key: "F Major",
      duration: "3:22",
      vocalType: "yarissah",
      vocalLabel: "Yarissah Vocals",
      productionNote: "Human poetry & Yarissah’s own vocals · AI-generated instrumental backing",
      story: "Yarissah’s own vocal recording of “Brick By Brick.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/3kss6jTytoMkLoB7Pczhc3?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/3kss6jTytoMkLoB7Pczhc3",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Brick By Brick" in data.js.`
    },
    {
      id: "love-i-cannot-say-original-vocals",
      title: "Love I Cannot Say — Original Vocals Version",
      year: "2026",
      key: "F Major",
      duration: "2:53",
      vocalType: "yarissah",
      vocalLabel: "Yarissah Vocals",
      productionNote: "Human poetry & Yarissah’s own vocals · AI-generated instrumental backing",
      story: "Yarissah’s own vocal recording of “Love I Cannot Say.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/2YUB3kByp1SydqIkhuCPVA?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/2YUB3kByp1SydqIkhuCPVA",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Love I Cannot Say" in data.js.`
    },
    {
      id: "my-heart-belongs-to-two",
      title: "My Heart Belongs To Two",
      year: "2026",
      key: "F Major",
      duration: "3:03",
      vocalType: "early-ai",
      vocalLabel: "Male AI Vocal",
      productionNote: "Human poetry by Yarissah · Male AI vocalist & AI-generated instrumental",
      story: "Original poetry by Yarissah brought to life with a male AI vocalist.",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/6onUJzTtT8S8wyLvAbbVB5?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/6onUJzTtT8S8wyLvAbbVB5",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "My Heart Belongs To Two" in data.js.`
    },
    {
      id: "porcelain-beneath-yarissah-version",
      title: "Porcelain Beneath (Yarissah Version)",
      year: "2026",
      key: "F Major",
      duration: "3:57",
      vocalType: "early-ai",
      vocalLabel: "Early AI Vocal",
      productionNote: "Human poetry by Yarissah · AI vocalist & AI-generated instrumental",
      story: "Formerly titled “My New Mask,” sharing the same original lyrics as Aurexis’ upcoming release “Porcelain Beneath.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/3L5nCJtw1iu1umZk2x2wFc?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/3L5nCJtw1iu1umZk2x2wFc",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Porcelain Beneath (Yarissah Version)" in data.js.`
    },
    {
      id: "where-i-belong",
      title: "Where I Belong",
      year: "2026",
      key: "F Major",
      duration: "2:57",
      vocalType: "early-ai",
      vocalLabel: "Early AI Vocal",
      productionNote: "Human poetry by Yarissah · Early AI vocalist & AI-generated instrumental",
      story: "The earlier AI-vocal release of “Where I Belong,” prior to Yarissah’s own vocal version.",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/5uHn29eKCzXBmTemKPPQaX?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/5uHn29eKCzXBmTemKPPQaX",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Where I Belong" in data.js.`
    },
    {
      id: "may-your-holidays-be-golden",
      title: "May Your Holidays Be Golden",
      year: "2026",
      key: "F Major",
      duration: "2:43",
      vocalType: "early-ai",
      vocalLabel: "Early AI Vocal",
      productionNote: "Human poetry by Yarissah · Early AI vocalist & AI-generated instrumental",
      story: "The earlier AI-vocal release of “May Your Holidays Be Golden.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/4pAB0ZNBXsvL7LoSYZ2e9h?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/4pAB0ZNBXsvL7LoSYZ2e9h",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "May Your Holidays Be Golden" in data.js.`
    },
    {
      id: "mend-my-broken-heart",
      title: "Mend My Broken Heart",
      year: "2026",
      key: "F Major",
      duration: "4:04",
      vocalType: "early-ai",
      vocalLabel: "Early AI Vocal",
      productionNote: "Human poetry by Yarissah · Early AI vocalist & AI-generated instrumental",
      story: "The earlier AI-vocal release of “Mend My Broken Heart.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/5bNPMPGp1mzjFF4CrgnOXY?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/5bNPMPGp1mzjFF4CrgnOXY",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Mend My Broken Heart" in data.js.`
    },
    {
      id: "still-in-this-skin",
      title: "Still In This Skin",
      year: "2026",
      key: "F Major",
      duration: "3:18",
      vocalType: "early-ai",
      vocalLabel: "Early AI Vocal",
      productionNote: "Human poetry by Yarissah · Early AI vocalist & AI-generated instrumental",
      story: "The earlier AI-vocal release of “Still In This Skin.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/7req87qi7GRxryxXxDbBtb?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/7req87qi7GRxryxXxDbBtb",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Still In This Skin" in data.js.`
    },
    {
      id: "brick-by-brick",
      title: "Brick By Brick",
      year: "2026",
      key: "F Major",
      duration: "3:21",
      vocalType: "early-ai",
      vocalLabel: "Early AI Vocal",
      productionNote: "Human poetry by Yarissah · Early AI vocalist & AI-generated instrumental",
      story: "The earlier AI-vocal release of “Brick By Brick.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/7GfczzaXpP1MDlXt4hq0iS?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/7GfczzaXpP1MDlXt4hq0iS",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Brick By Brick" in data.js.`
    },
    {
      id: "love-i-cannot-say",
      title: "Love I Cannot Say",
      year: "2026",
      key: "F Major",
      duration: "2:52",
      vocalType: "early-ai",
      vocalLabel: "Early AI Vocal",
      productionNote: "Human poetry by Yarissah · Early AI vocalist & AI-generated instrumental",
      story: "The earlier AI-vocal release of “Love I Cannot Say.”",
      embedProvider: "Spotify",
      embedUrl: "https://open.spotify.com/embed/track/4JOPw3Wg2Wh8EWW0qsYyuW?utm_source=generator&theme=0",
      links: {
        spotify: "https://open.spotify.com/track/4JOPw3Wg2Wh8EWW0qsYyuW",
        youtube: "https://www.youtube.com/@Yarissah",
        apple: "https://music.apple.com/us/artist/yarissah/6837405742"
      },
      lyrics: `Lyrics coming soon — add Yarissah’s original lyrics for "Love I Cannot Say" in data.js.`
    }
  ],

  about: {
    heading: "From written poetry to her own voice.",
    paragraphs: [
      "“I’m a 65-year-old retired mom of two amazing kids. I love poetry and music. I use AI to assist me in bringing my poetry to life, and I’m slowly replacing my AI vocals with my own vocals. I hope I can help inspire people around the world to never give up on your dreams—no matter how big, how small, or your age.”",
      "Rooted in storytelling, lived memory, and the warm range of F Major, Yarissah’s catalog began as a way to hear her original poetry come alive as country songs. Today, she is gradually re-recording her catalog in her own voice.",
      "Because she is capturing these vocals independently as she grows into the craft, her self-sung tracks still carry an intimate, slightly “phone-recorded” home-demo feel—even after mastering. Rather than hiding that rawness, she embraces it as an honest snapshot of a real voice finding its footing."
    ],
    pressFacts: [
      { label: "Genre", value: "Country / Modern Americana" },
      { label: "Vocal Key & Range", value: "F Major · Warm Alto / Mezzo" },
      { label: "Songwriting", value: "100% Human-Written Poetry & Lyrics" },
      { label: "Open To", value: "Co-Writes, Acoustic Sessions & Press" }
    ]
  },

  disclosure: {
    heading: "Transparent about how every song is made.",
    lead:
      "Honesty is at the heart of country music. Here is exactly what is human and what is AI-assisted across the Yarissah catalog.",
    pillars: [
      {
        badge: "100% Human",
        title: "Poetry & Lyrics",
        text: "Every lyric, poem, and story is written by Yarissah from personal experience—never generated by AI."
      },
      {
        badge: "Human Voice (In Progress)",
        title: "Yarissah’s Vocals",
        text: "New releases feature Yarissah singing her own F Major vocals. Even after mastering, they carry an intimate, close-up “phone-recorded” quality—honest home takes as she transitions from early AI-vocalist demos (clearly tagged “Early AI Vocal”) toward studio recordings."
      },
      {
        badge: "AI-Generated",
        title: "Instrumentals & Music Videos",
        text: "Instrumentals, backing arrangements, and music videos are currently AI-generated to support independent songwriting and visual storytelling while she builds toward live acoustic collaborations."
      }
    ]
  }
};
