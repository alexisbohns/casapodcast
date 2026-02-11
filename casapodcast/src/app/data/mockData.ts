export interface Platform {
  name: string;
  url: string;
}

export interface Guest {
  name: string;
}

export interface Story {
  id: string;
  title: string;
  reference: string;
  episodeId: string;
  episodeTitle: string;
  summary: string;
  platforms: Platform[];
  votes: {
    guilty: number;
    notGuilty: number;
  };
}

export interface StatGame {
  id: string;
  title: string;
  category: string;
  question: string;
  episodeId: string;
  episodeTitle: string;
  resources: string[];
  surveyOptions: string[];
  isReleased: boolean;
  results?: {
    option: string;
    percentage: number;
  }[];
}

export interface Episode {
  id: string;
  title: string;
  guests: Guest[];
  summary: string;
  storyIds: string[];
  statGameIds: string[];
  platforms: Platform[];
  releaseDate: string;
}

export const episodes: Episode[] = [
  {
    id: "ep1",
    title: "Red Flags in Dating",
    guests: [
      { name: "Sarah" },
      { name: "Mike" },
      { name: "Jessica" },
      { name: "Tom" }
    ],
    summary: "The CASA crew dives deep into the world of dating red flags, discussing what behaviors are deal-breakers and which ones might just be yellow flags. From social media habits to first date behaviors, we explore it all.",
    storyIds: ["story1", "story2"],
    statGameIds: ["stat1"],
    platforms: [
      { name: "Spotify", url: "https://spotify.com/casa-ep1" },
      { name: "Apple Podcasts", url: "https://apple.com/podcasts/casa-ep1" },
      { name: "YouTube", url: "https://youtube.com/casa-ep1" }
    ],
    releaseDate: "2026-02-01"
  },
  {
    id: "ep2",
    title: "The Ex Files",
    guests: [
      { name: "Sarah" },
      { name: "Mike" },
      { name: "Jessica" },
      { name: "Tom" }
    ],
    summary: "Can exes be friends? Should you stalk your partner's ex on Instagram? This episode tackles all the complicated questions about past relationships and how they affect current ones.",
    storyIds: ["story3"],
    statGameIds: ["stat2"],
    platforms: [
      { name: "Spotify", url: "https://spotify.com/casa-ep2" },
      { name: "Apple Podcasts", url: "https://apple.com/podcasts/casa-ep2" },
      { name: "YouTube", url: "https://youtube.com/casa-ep2" }
    ],
    releaseDate: "2026-01-25"
  },
  {
    id: "ep3",
    title: "Love Languages Decoded",
    guests: [
      { name: "Sarah" },
      { name: "Mike" },
      { name: "Jessica" },
      { name: "Tom" }
    ],
    summary: "We break down the five love languages and debate whether they're actually helpful or just another relationship trend. Plus, we try to guess which love language is most common among millennials.",
    storyIds: ["story4", "story5"],
    statGameIds: ["stat3"],
    platforms: [
      { name: "Spotify", url: "https://spotify.com/casa-ep3" },
      { name: "Apple Podcasts", url: "https://apple.com/podcasts/casa-ep3" },
      { name: "YouTube", url: "https://youtube.com/casa-ep3" }
    ],
    releaseDate: "2026-01-18"
  }
];

export const stories: Story[] = [
  {
    id: "story1",
    title: "My Date Kept His Sunglasses On Through Dinner",
    reference: "https://reddit.com/r/relationships/example1",
    episodeId: "ep1",
    episodeTitle: "Red Flags in Dating",
    summary: "A woman went on a first date with a guy who refused to take off his sunglasses the entire time, even inside the restaurant. When she asked about it, he said he 'looks better with them on.' She's wondering if this is a red flag or if she's being too judgmental.",
    platforms: [
      { name: "Spotify (Chapter)", url: "https://spotify.com/casa-ep1#chapter1" },
      { name: "Apple Podcasts (Timestamp)", url: "https://apple.com/podcasts/casa-ep1#15:30" },
      { name: "YouTube (Timestamp)", url: "https://youtube.com/casa-ep1?t=930" }
    ],
    votes: {
      guilty: 78,
      notGuilty: 22
    }
  },
  {
    id: "story2",
    title: "She Listed All Her Requirements on the First Date",
    reference: "https://reddit.com/r/dating_advice/example2",
    episodeId: "ep1",
    episodeTitle: "Red Flags in Dating",
    summary: "A man shares his experience of a first date where the woman pulled out a physical list of 'non-negotiables' for a relationship, including specific income requirements, preferred vacation destinations, and even the number of children she wants. He's torn between respecting her honesty and feeling like it's too transactional.",
    platforms: [
      { name: "Spotify (Chapter)", url: "https://spotify.com/casa-ep1#chapter2" },
      { name: "Apple Podcasts (Timestamp)", url: "https://apple.com/podcasts/casa-ep1#28:45" },
      { name: "YouTube (Timestamp)", url: "https://youtube.com/casa-ep1?t=1725" }
    ],
    votes: {
      guilty: 65,
      notGuilty: 35
    }
  },
  {
    id: "story3",
    title: "My Partner Still Has Photos with Their Ex",
    reference: "https://reddit.com/r/relationship_advice/example3",
    episodeId: "ep2",
    episodeTitle: "The Ex Files",
    summary: "Someone is frustrated because their partner of six months still has photos with their ex on Instagram. The partner says they're 'part of my history' and doesn't want to erase the past. The poster feels disrespected but doesn't want to seem controlling.",
    platforms: [
      { name: "Spotify (Chapter)", url: "https://spotify.com/casa-ep2#chapter1" },
      { name: "Apple Podcasts (Timestamp)", url: "https://apple.com/podcasts/casa-ep2#12:20" },
      { name: "YouTube (Timestamp)", url: "https://youtube.com/casa-ep2?t=740" }
    ],
    votes: {
      guilty: 42,
      notGuilty: 58
    }
  },
  {
    id: "story4",
    title: "Acts of Service vs. Actually Listening",
    reference: "https://reddit.com/r/relationships/example4",
    episodeId: "ep3",
    episodeTitle: "Love Languages Decoded",
    summary: "A person whose love language is 'words of affirmation' is frustrated with their partner who shows love through 'acts of service.' The partner always does helpful things around the house but never says 'I love you' or gives compliments. They're wondering if they're incompatible.",
    platforms: [
      { name: "Spotify (Chapter)", url: "https://spotify.com/casa-ep3#chapter1" },
      { name: "Apple Podcasts (Timestamp)", url: "https://apple.com/podcasts/casa-ep3#18:15" },
      { name: "YouTube (Timestamp)", url: "https://youtube.com/casa-ep3?t=1095" }
    ],
    votes: {
      guilty: 38,
      notGuilty: 62
    }
  },
  {
    id: "story5",
    title: "Physical Touch: Too Much or Not Enough?",
    reference: "https://reddit.com/r/relationship_advice/example5",
    episodeId: "ep3",
    episodeTitle: "Love Languages Decoded",
    summary: "One partner needs constant physical affection (holding hands, cuddling, etc.) while the other feels suffocated by too much touch. The high-touch partner feels unloved, while the low-touch partner feels their boundaries aren't being respected.",
    platforms: [
      { name: "Spotify (Chapter)", url: "https://spotify.com/casa-ep3#chapter2" },
      { name: "Apple Podcasts (Timestamp)", url: "https://apple.com/podcasts/casa-ep3#32:50" },
      { name: "YouTube (Timestamp)", url: "https://youtube.com/casa-ep3?t=1970" }
    ],
    votes: {
      guilty: 45,
      notGuilty: 55
    }
  }
];

export const statGames: StatGame[] = [
  {
    id: "stat1",
    title: "Dating Red Flags Survey",
    category: "Dating Behavior",
    question: "What percentage of people consider checking their phone constantly on a first date to be a major red flag?",
    episodeId: "ep1",
    episodeTitle: "Red Flags in Dating",
    resources: [
      "Pew Research Center Dating Survey 2024",
      "Match.com Singles in America Study"
    ],
    surveyOptions: ["40-50%", "50-60%", "60-70%", "70-80%", "80-90%"],
    isReleased: true,
    results: [
      { option: "40-50%", percentage: 5 },
      { option: "50-60%", percentage: 12 },
      { option: "60-70%", percentage: 18 },
      { option: "70-80%", percentage: 45 },
      { option: "80-90%", percentage: 20 }
    ]
  },
  {
    id: "stat2",
    title: "Ex-Partner Friendship Stats",
    category: "Relationship Dynamics",
    question: "What percentage of people remain friends with at least one ex-partner?",
    episodeId: "ep2",
    episodeTitle: "The Ex Files",
    resources: [
      "Journal of Social Psychology Study 2025",
      "eHarmony Relationship Survey"
    ],
    surveyOptions: ["10-20%", "20-30%", "30-40%", "40-50%", "50-60%"],
    isReleased: true,
    results: [
      { option: "10-20%", percentage: 8 },
      { option: "20-30%", percentage: 22 },
      { option: "30-40%", percentage: 38 },
      { option: "40-50%", percentage: 25 },
      { option: "50-60%", percentage: 7 }
    ]
  },
  {
    id: "stat3",
    title: "Most Common Love Language",
    category: "Love Languages",
    question: "What is the most common primary love language among adults aged 25-35?",
    episodeId: "ep3",
    episodeTitle: "Love Languages Decoded",
    resources: [
      "The 5 Love Languages Official Survey",
      "Psychology Today Research"
    ],
    surveyOptions: [
      "Words of Affirmation",
      "Acts of Service",
      "Receiving Gifts",
      "Quality Time",
      "Physical Touch"
    ],
    isReleased: false
  }
];
