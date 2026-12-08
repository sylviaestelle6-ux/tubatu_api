(async () => {
  if (typeof supabaseClient === "undefined" || !supabaseClient?.auth) {
    console.warn("supabaseClient is not initialized yet.");
    return;
  }
  const { data: { session } } = await supabaseClient.auth.getSession();
  // if (!session) window.location.href = "INDEX.html";
})();

const confirmLogoutBtn = document.getElementById("confirmLogoutBtn");

if (confirmLogoutBtn) {
  confirmLogoutBtn.addEventListener("click", async () => {
    confirmLogoutBtn.textContent = "Logging out...";
    confirmLogoutBtn.disabled = true;

    try {
      if (typeof supabaseClient !== "undefined" && supabaseClient?.auth) {
        await supabaseClient.auth.signOut();
      }
    } catch (err) {
      console.error("Logout error:", err);
    }

    localStorage.removeItem("txtGuideHandle");
    localStorage.removeItem("txtGuideUser");
    localStorage.removeItem("txtGuideEmail");

    window.location.href = "index.html";
  });
}

const MEMBERS = [
  {
    name: "Soobin",
    fullName: "Choi Soo-bin",
    slideNo: "SLIDE 01 / 05",
    role: "Leader & Lead Vocalist",
    nationality: "🇰🇷 South Korean",
    animal: "🐰 Bunny",
    mbti: "ISFP",
    bloodType: "A",
    zodiac: "♐ Sagittarius",
    traineePeriod: "~3 Years",
    height: "185 cm (6'1\")",
    photo: "members/soobin.jpg",
    initials: "SB",
    igHandle: "@page.soobin",
    igUrl: "https://www.instagram.com/page.soobin",
    career: "Debuted with TXT in March 2019; serves as group leader across eras and hosts major broadcasts and events.",
    born: "Dec 5, 2000",
    eraNote: "Steady leadership and warm stage presence."
  },
  {
    name: "Yeonjun",
    fullName: "Choi Yeon-jun",
    slideNo: "SLIDE 02 / 05",
    role: "Main Dancer, Main Rapper & Lead Vocalist",
    nationality: "🇰🇷 South Korean",
    animal: "🦊 Desert Fox",
    mbti: "ENFP",
    bloodType: "A",
    zodiac: "♍ Virgo",
    traineePeriod: "~4 Years",
    height: "181.5 cm (5'11\")",
    photo: "members/yeonjun.jpg",
    initials: "YJ",
    igHandle: "@yawnzzn",
    igUrl: "https://www.instagram.com/yawnzzn",
    career: "Debuted in March 2019; known for high-impact choreography, versatile vocals/rap, and solo/fashion projects.",
    born: "Sep 13, 1999",
    eraNote: "Dynamic performer and oldest member."
  },
  {
    name: "Beomgyu",
    fullName: "Choi Beom-gyu",
    slideNo: "SLIDE 03 / 05",
    role: "Lead Vocalist, Lead Dancer & Visual ",
    nationality: "🇰🇷 South Korean",
    animal: "🐻 Bear / Tiger",
    mbti: "INFJ",
    bloodType: "AB",
    zodiac: "♓ Pisces",
    traineePeriod: "~2 Years",
    height: "180 cm (5'11\")",
    photo: "members/beomgyu.jpg",
    initials: "BG",
    igHandle: "@bamgyuuuu",
    igUrl: "https://www.instagram.com/bamgyuuuu",
    career: "Joined TXT ahead of debut in 2019; contributes songwriting/production alongside expressive vocals.",
    born: "Mar 13, 2001",
    eraNote: "Creative musicality and expressive stage energy."
  },
  {
    name: "Taehyun",
    fullName: "Kang Tae-hyun",
    slideNo: "SLIDE 04 / 05",
    role: "Main Vocalist",
    nationality: "🇰🇷 South Korean",
    animal: "🐿️ Squirrel",
    mbti: "ESTP",
    bloodType: "A",
    zodiac: "♒ Aquarius",
    traineePeriod: "~3 Years",
    height: "177 cm (5'10\")",
    photo: "members/taehyun.jpg",
    initials: "TH",
    igHandle: "@you.th",
    igUrl: "https://www.instagram.com/you.th",
    career: "Debuted in March 2019; anchors vocal range, rock-pop hooks, and studio vocal precision.",
    born: "Feb 5, 2002",
    eraNote: "Strong vocal power and sharp lyricism."
  },
  {
    name: "Hueningkai",
    fullName: "Kai Kamal Huening",
    slideNo: "SLIDE 05 / 05",
    role: "Vocalist, Multi-Instrumentalist & Maknae",
    nationality: "🇺🇸 Korean-American",
    animal: "🐧 Penguin",
    mbti: "ISTP",
    bloodType: "A",
    zodiac: "♌ Leo",
    traineePeriod: "~2.5 Years",
    height: "183 cm (6'0\")",
    photo: "members/hueningkai.jpg",
    initials: "HK",
    igHandle: "@kaikamal_",
    igUrl: "https://www.instagram.com/kaikamal_",
    career: "Debuted in March 2019 as youngest member; plays multiple instruments and brings bright vocal versatility.",
    born: "Aug 14, 2002",
    eraNote: "Versatile vocalist and instrumentalist."
  }
];

const DISCOGRAPHY = [
  { date: "2019-03-04", title: "The Dream Chapter: Star", format: "Korean EP", lang: "Korean", track: "CROWN", songs: ["Blue Orangeade", "CROWN", "Our Summer", "Cat & Dog", "Nap of a star"], info: "Debut EP introducing TXT's storybook coming-of-age concept.", cover: "cover/dream_chapter_star.jpg", accent: "#6ec6ff", spotify: "https://open.spotify.com/album/5GiLAzb049s1SsDiUPhHVz?si=CVDtp9_vSw-IyybHwK6TsA&utm_source=copy-link&sci=spotify%3Acard-config%3A4hzEKWBIY5RmfxtJwHAV8V" },
  { date: "2019-10-21", title: "The Dream Chapter: Magic", format: "Korean Studio Album", lang: "Korean", track: "9 and Three Quarters (Run Away)", songs: ["New Rules", "Run Away", "Roller Coaster", "Poppin' Star", "Can't We Just Leave The Monster Alive?", "Magic Island", "20cm", "Angel Or Devil"], info: "First full-length Korean album expanding the Dream Chapter.", cover: "cover/dc_magic.jpg", accent: "#39b57a", spotify: "https://open.spotify.com/album/7yDyRk7Wvvw7JM1kqV4tJf?si=D4y7pwWWR0Wg5BQeAInJqw&utm_source=copy-link&sci=spotify%3Acard-config%3A01YRXKnnvatnuF75m2E64z" },
  { date: "2020-01-15", title: "Magic Hour", format: "Japanese Single Album", lang: "Japanese", track: "Run Away (Japanese Ver.)", songs: ["Run Away [Japanese Ver.]", "CROWN [Japanese Ver.]", "Angel Or Devil [Japanese Ver.]"], info: "Japanese debut single release.", cover: "cover/magic_hour.jpg", accent: "#f4b942", spotify: "https://open.spotify.com/album/0q7bDr9lPLduHdECJOYZ8B?si=h0_XXSbDRCepqJAJOb_1Ng&utm_source=copy-link&sci=spotify%3Acard-config%3A0bWScsRvkIhFUkZcGwU3Xl" },
  { date: "2020-05-18", title: "The Dream Chapter: Eternity", format: "Korean EP", lang: "Korean", track: "Can't You See Me?", songs: ["Drama", "Can't You See Me?", "Fairy of Shampoo", "Maze in the Mirror", "Puma", "Eternally"], info: "Explores friendship tension and growing pains.", cover: "cover/dc_eternity.png", accent: "#3b5bdb", spotify: "https://open.spotify.com/album/4jTVGyo4fSSFniFPbfr0bW?si=V0Lv2dqoSjiBVwSBsWABEw&utm_source=copy-link&sci=spotify%3Acard-config%3A0AmutzIuXluQP0mtSUCnE9" },
  { date: "2020-10-26", title: "Minisode1: Blue Hour", format: "Korean EP", lang: "Korean", track: "Blue Hour", songs: ["Ghosting", "Blue Hour", "We Lost The Summer", "Wishlist", "Way Home"], cover: "cover/blue_hour.jpg", accent: "#48bdf8", info: "Bridges The Dream Chapter with vibrant disco-pop sound.", spotify: "https://open.spotify.com/album/2DDNDdePEx9R0bBwRqahdr?si=NKC5Kh3vStWTRtJ3Sb6yCg&utm_source=copy-link&sci=spotify%3Acard-config%3A6bK087sac5D8frRoFbOxrq" },
  { date: "2021-01-20", title: "Still Dreaming", format: "Japanese Studio Album", lang: "Japanese", track: "Force / Blue Hour (Japanese Ver.)", songs: ["INTRO: Dreaming", "Blue Hour [Japanese Ver.]", "Force", "CROWN [Japanese Ver.]", "Run Away [Japanese Ver.]"], cover: "cover/still_dreaming.jpg", accent: "#60a5fa", info: "First Japanese studio album.", spotify: "https://open.spotify.com/album/6lNj7Qeyd2x48m0NX3w2Sf?si=7SHJUZSaQRCAD-lXLzDJWA&utm_source=copy-link&sci=spotify%3Acard-config%3A5jNPxuYHpNwX8QaQmgBODd" },
  { date: "2021-05-31", title: "The Chaos Chapter: Freeze", format: "Korean Studio Album", lang: "Korean", track: "0X1=LOVESONG (I Know I Love You)", songs: ["Anti-Romantic", "0X1=LOVESONG (I Know I Love You)", "Magic", "Ice Cream", "What if I had been that PUMA", "No Rules", "Dear Sputnik", "Frost"], cover: "cover/freeze.jpg", accent: "#2563eb", info: "Shifts into emotional alt-rock and youth reality.", spotify: "https://open.spotify.com/album/5Zdr9vactwnJH4Vpe9Mid9?si=7nBKmNyPQhuAac6D9vL52Q&utm_source=copy-link&sci=spotify%3Acard-config%3A6jT023gg4SjS5iKAXEN5Eb" },
  { date: "2021-08-17", title: "The Chaos Chapter: FIGHT OR ESCAPE", format: "Korean Repackage Album", lang: "Korean", track: "LO$ER=LO♡ER", songs: ["LO$ER=LO♡ER", "Anti-Romantic", "0X1=LOVESONG (I Know I Love You) feat. Seori", "Magic", "Ice Cream", "What if I had been that PUMA", "No Rules", "Dear Sputnik", "Frost", "MOA Diary (Dubaddu Wari Wari)", "0X1=LOVESONG (I Know I Love You) [Emocore Mix]"], cover: "cover/fight-escape.jpg", accent: "#ef4444", info: "Repackage wrapping up the Chaos Chapter with 'LO$ER=LO♡ER' and 'MOA Diary'.", spotify: "https://open.spotify.com/album/2CjIfWoFITACUOlWGB7os5?si=y81YRepvQYyWSWc2LZEo8w&utm_source=copy-link&sci=spotify%3Acard-config%3A46H9NMSjBxiYcqAOFJCcnx" },
  { date: "2021-11-10", title: "Chaotic Wonderland", format: "Japanese EP", lang: "Japanese", track: "0X1=LOVESONG (Japanese Ver.)", songs: ["INTRO: MOA", "0X1=LOVESONG [Japanese Ver.]", "Ito", "MOA Diary [Japanese Ver.]"], cover: "cover/chaotic_wonder.jpg", accent: "#818cf8", info: "Japanese EP continuing the Chaos Chapter.", spotify: "https://open.spotify.com/album/3aOc7Dx7XaZusfqxjDzrVL?si=Q-3AnWIYSTW26dJWG7IRUg&utm_source=copy-link&sci=spotify%3Acard-config%3A4maoXGLs19g1yHA7QemO3A" },
  { date: "2022-05-09", title: "Minisode 2: Thursday's Child", format: "Korean EP", lang: "Korean", track: "Good Boy Gone Bad", songs: ["Opening Sequence", "Good Boy Gone Bad", "Trust Fund Baby", "Lonely Boy", "Thursday's Child Has Far To Go"], cover: "cover/thursday_child.jpg", accent: "#e11d48", info: "Captures heartbreak and raw transition emotions.", spotify: "https://open.spotify.com/album/1o8jYrnyZueTPIdhlHuTc8?si=_f5sPVtKSXWlzzZO5MVSUQ&utm_source=copy-link&sci=spotify%3Acard-config%3A5aOcaZb30ORpjdosVD0ZzM" },
  { date: "2023-01-27", title: "The Name Chapter: Temptation", format: "Korean EP", lang: "Korean", track: "Sugar Rush Ride", songs: ["Devil by the Window", "Sugar Rush Ride", "Happy Fools", "Tinnitus", "Farewell, Neverland"], cover: "cover/temptation.jpg", accent: "#f43f5e", info: "Opens The Name Chapter with a lush, hypnotic sound.", spotify: "https://open.spotify.com/album/7gkb4MxKe9rnoR3wxbJXJg?si=yICJ71etTcu2VpzSGOGKIQ&utm_source=copy-link&sci=spotify%3Acard-config%3A1NTJU5msrmdJZo7UVf3Nnl" },
  { date: "2023-07-05", title: "Sweet", format: "Japanese Studio Album", lang: "Japanese", track: "Sugar Rush Ride (Japanese Ver.)", songs: ["Sugar Rush Ride [Japanese Ver.]", "Hydrangea Love", "Good Boy Gone Bad [Japanese Ver.]"], cover: "cover/sweet.jpg", accent: "#fb7185", info: "Second Japanese full-length studio album.", spotify: "https://open.spotify.com/album/60A86b5rgjI35DzjphO0Iy?si=i3JroVVgSy6emNOSf1IZ2A&utm_source=copy-link&sci=spotify%3Acard-config%3A1BB9rpMFXJt3Bc0X8mqXwE" },
  { date: "2023-10-13", title: "The Name Chapter: Freefall", format: "Korean Studio Album", lang: "Korean", track: "Chasing That Feeling", songs: ["Growing Pain", "Chasing That Feeling", "Back for More", "Dreamer", "Deep Down", "Happily Ever After", "Skipping Stones", "Blue Spring", "Do It Like That"], cover: "cover/freefall.jpg", accent: "#f59e0b", info: "Full-length album facing reality and moving forward.", spotify: "https://open.spotify.com/album/63fWdGyeBj8VDjvHSUROx3?si=KcWWRCsxTZ6SdPDCOhPxQA&utm_source=copy-link&sci=spotify%3Acard-config%3A5NZydvMsVSlDF5xH2PuJrs" },
  { date: "2024-04-01", title: "Minisode 3: Tomorrow", format: "Korean EP", lang: "Korean", track: "Deja Vu", songs: ["I'll See You There Tomorrow", "Deja Vu", "Miracle", "The Killa", "Quarter Life"], cover: "cover/tomorrow.jpg", accent: "#f97316", info: "Reflects on promised tomorrows and remembrance.", spotify: "https://open.spotify.com/album/0mDwrOXZHN1lgCNeBvkBbj?si=1vgb0hy5T7G7WR2jwF3MEw&utm_source=copy-link&sci=spotify%3Acard-config%3A3M1osUuuWiOY93UjEfWWfi" },
  { date: "2024-11-04", title: "The Star Chapter: Sanctuary", format: "Korean EP", lang: "Korean", track: "Over The Moon", songs: ["Heaven", "Over The Moon", "Danger", "Resist (Not Gonna Run Away)", "Forty One Winks", "Higher Than Heaven"], cover: "cover/sanctuary.jpg", accent: "#3b82f6", info: "Launches The Star Chapter around finding love and sanctuary.", spotify: "https://open.spotify.com/album/72JboNccBYyXR676YNfcYE?si=UGEKN4k-T-KUH9u4hRhuQw&utm_source=copy-link&sci=spotify%3Acard-config%3A6S3QXt5HXHNNkgPmoVnxHB" },
  { date: "2025-07-21", title: "The Star Chapter: Together", format: "Korean Studio Album", lang: "Korean", track: "The Star Chapter Era", songs: ["Upside down Kiss", "Beautiful Strangers", "Ghost Girl", "Sunday Driver", "Dance with You", "Take my Half", "Bird of Night", "Song of the Stars"], cover: "cover/together.jpg", accent: "#38bdf8", info: "Studio chapter celebrating togetherness and growth.", spotify: "https://open.spotify.com/album/1FwFdMp4ewxTlLSudNzlyG?si=f_pT_Fd7QJCIvfSqaeGSDg&utm_source=copy-link&sci=spotify%3Acard-config%3A7M7JpTls0cLQ28cdamObDN" },
  { date: "2025-10-20", title: "Starkissed", format: "Japanese Studio Album", lang: "Japanese", track: "Starkissed Era", songs: ["Can't Stop", "Beautiful Strangers (Japanese Ver.)", "Where do you Go?", "Deja Vu (Japanese Ver.)", "We'll never change", "Sending secret signals", "Kitto Zutto", "Step by Step", "Rise", "Song of the Stars (Japanese Ver.)"], cover: "cover/starkissed.jpg", accent: "#a78bfa", info: "Japanese studio album release.", spotify: "https://open.spotify.com/album/6iPNWX9dibeWPMaVuhRKEw?si=p3b_LEbsQQq48F-Y3Uu2Gg&utm_source=copy-link&sci=spotify%3Acard-config%3A7LJ2WqCjTqirkbU39M38uV" },
  { date: "2026-04-13", title: "7th Year： A Moment of Stillness in the Thorns", format: "Korean EP", lang: "Korean", track: "Bed of Thorns", songs: ["Bed of Thorns", "Stick with You", "Take me to Nirvana (ft.Vinida Weng)", "So What", "21st Century Romance", "Dream of mine"], cover: "cover/thorns.jpg", accent: "#94a3b8", info: "Marks their seventh-year chapter milestone.", spotify: "https://open.spotify.com/album/55LBvRI4i4FUUf5dYKVMHk?si=UMn1teU2Sgm1uW0reSK1SQ&utm_source=copy-link&sci=spotify%3Acard-config%3A05cuViwW36niR2j9SPgtdX" },
  { date: "2026-11-16", title: "Perfect Storm", format: "Korean EP (9th Mini Album)", lang: "Korean", track: "Angel Bite", songs: ["Angel Bite", "Storm is...", "Higher Love", "Sweetest Escape", "Touch the Sky", "Hate it or Love it"], cover: "cover/perfect_storm.jpg", accent: "#ff4fd8", info: "Six-track 9th mini album released alongside the Steal the Wind world tour.", spotify: "https://open.spotify.com/album/0GiFQ9l5vsV257q8URl6XJ?si=jf7UigqFQXqo6oDhvbf61g&utm_source=copy-link&sci=spotify%3Acard-config%3A53SNROVZUqyPnVuKAt4X2J" }
];

const WEEKLY_FUN_FACTS = [
  { tag: "GROUP ORIGIN", title: "Morse Code Teasers", body: "Before TXT debuted in March 2019, BigHit introduced each member using Morse code spelling 'DREAMING' at the end of their introduction films." },
  { tag: "FANDOM NAME", title: "Moments of Alwaysness", body: "MOA stands for 'Moments of Alwaysness'— meaning every moment TXT and their fans share together—and also means 'gather' (모아) in Korean." },
  { tag: "HEIGHT RECORD", title: "Tallest Boy Group Lineup", body: "With an average height exceeding 181 cm (5'11\"), TXT is widely recognized as one of the tallest active K-pop boy groups." },
  { tag: "STAGE IDENTITY", title: "No Fixed Positions", body: "Aside from Soobin as the official leader, TXT debuted without rigid main/sub labels so every member could rotate vocals, rap, and center choreography." },
  { tag: "SOUND SIGNATURE", title: "Song Title Length", body: "TXT holds some of K-pop's longest official track titles, including 'Can't We Just Leave The Monster Alive?' and '9 and Three Quarters (Run Away)'." },
  { tag: "LORE DETAIL", title: "The +U Universe", body: "TXT's storyline (+U / The Star Seekers) connects music videos across years through recurring motifs of horns, wings, a magic island, and a promised eclipse." }
];

const TRIVIA_VAULT = [
  { category: "Group", tag: "DEBUT MILESTONE", title: "First Rookie Grand Slam", body: "TXT swept major Rookie of the Year awards across MMA, MAMA, Golden Disc, Gaon Chart, and Seoul Music Awards within their debut year." },
  { category: "Members", tag: "SOOBIN", title: "Music Bank Legend", body: "Soobin served as a beloved MC on KBS Music Bank alongside Oh My Girl's Arin, earning Best Couple at the KBS Entertainment Awards." },
  { category: "Members", tag: "YEONJUN", title: "Legendary Trainee", body: "Yeonjun consistently ranked 1st in dance, vocals, and rap during monthly evaluations as a BigHit trainee before debut." },
  { category: "Members", tag: "BEOMGYU", title: "Studio Producer", body: "Beomgyu co-produced 'Maze in the Mirror' from The Dream Chapter: Eternity, drawing from his trainee diaries." },
  { category: "Members", tag: "TAEHYUN", title: "Magic & High Notes", body: "Taehyun practiced close-up card magic as a kid and is famous for delivering live rock vocals in '0X1=LOVESONG' and 'Frost'." },
  { category: "Members", tag: "HUENINGKAI", title: "Multi-Instrumentalist", body: "Hueningkai plays piano, guitar, drums, and flute, and co-produced the fan-favorite track 'Dear Sputnik'." }
];

const PUZZLES = [
  {
    id: "puzzle-1",
    codeLabel: "CIPHER 01 · DEBUT DATE",
    title: "The Day the Star Rose",
    question: "Enter the 6-digit debut date of TOMORROW X TOGETHER in YYMMDD format.",
    hint: "Hint: March 4, 2019",
    answers: ["190304", "20190304", "03/04/19", "03-04-19", "3/4/19", "3-4-19", "190304", "2019-03-04", "2019/03/04"],
    secretTitle: "CLASSIFIED ARCHIVE #01 · +U PROLOGUE",
    secretLore: "In 'Nap of a Star', the five boys make a pact under a starlit sky: even if horns or wings grow on them, they promise to remember each other's names when darkness falls."
  },
  {
    id: "puzzle-2",
    codeLabel: "CIPHER 02 · PLATFORM NUMBER",
    title: "Gateway to Magic Island",
    question: "In TXT's first studio album title track 'Run Away', what magical train platform number do the members wait at?",
    hint: "Hint: Look at the full Korean/English title of 'Run Away' (number).",
    answers: ["9 3/4", "9 and three quarters", "9.75", "93/4", "9 3/4 quarters", "9 and three-quarters", "9 3/4th", "9 3/4th platform", "9 3/4th station", "9 3/4th train station"],
    secretTitle: "CLASSIFIED ARCHIVE #02 · THE MAGIC ISLAND PACT",
    secretLore: "Platform 9¾ leads to Magic Island, a sanctuary where time stops for the five boys, until they forget their promise and the island burns in 'Eternally'."
  },
  {
    id: "puzzle-3",
    codeLabel: "CIPHER 03 · PRE-DEBUT SECRET",
    title: "The Hidden Word in the Beep",
    question: "At the end of every member's 2019 'Introduction Film', a hidden 8-letter English word was spelled out in Morse code—also matching the title of TXT's 2021 Japanese album 'Still _______'. What is the word?",
    hint: "Hint: Fill in the blank: 'Still ________' (8 letters).",
    answers: ["dreaming"],
    secretTitle: "CLASSIFIED ARCHIVE #03 · THE STAR SEEKERS",
    secretLore: "Each member's teaser film ended with 'DREAMING' in Morse code, linking Soobin, Yeonjun, Beomgyu, Taehyun, and Hueningkai as the five Star Seekers bound by fate."
  },
  {
    id: "puzzle-4",
    codeLabel: "CIPHER 04 · SYMBOLISM",
    title: "The Two Cursed Gifts",
    question: "In TXT's +U storyline, one boy wakes up with horns on his head while another grows _____ on his back. What is the 5-letter plural word?",
    hint: "Hint: Featured in 'CROWN' and 'Nap of a Star' (starts with W).",
    answers: ["wings", "wing"],
    secretTitle: "CLASSIFIED ARCHIVE #04 · HORNS & WINGS",
    secretLore: "In the +U universe, the boy with horns (Yeonjun) and the boy with wings (Hueningkai) represent feeling like outcasts while growing up—until the five realize their differences are what complete each other."
  },
  {
    id: "puzzle-5",
    codeLabel: "CIPHER 05 · FANDOM CODE",
    title: "Alwaysness & Gathering",
    question: "What 3-letter fandom name stands for 'Moments of Alwaysness' and also means 'to gather' in Korean?",
    hint: "Hint: Announced officially on August 22, 2019.",
    answers: ["moa"],
    secretTitle: "CLASSIFIED ARCHIVE #05 · THE ETERNAL PROMISE",
    secretLore: "MOA is woven directly into TXT's discography, from 'MOA Diary (Dubaddu Wari Wari)' to 'Blue Spring', a song written and composed by all five members dedicated solely to their fans."
  }
];

const PUZZLE_STORAGE_PREFIX = "txtGuideUnlockedPuzzles";
const LOUNGE_STORAGE_KEY = "txtGuideLoungeComments";
const OWNER_KEY_STORAGE_KEY = "txtGuideOwnerKey";

function getPuzzleStorageKey() {
  const email = (localStorage.getItem("txtGuideEmail") || "").trim().toLowerCase();
  if (email) return `${PUZZLE_STORAGE_PREFIX}:${email}`;
  if (supabaseUserId) return `${PUZZLE_STORAGE_PREFIX}:uid:${supabaseUserId}`;
  return `${PUZZLE_STORAGE_PREFIX}:guest:${getBrowserOwnerKey()}`;
}

function getUnlockedPuzzles() {
  try {
    const key = getPuzzleStorageKey();
    const raw = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUnlockedPuzzles(puzzleIds) {
  const key = getPuzzleStorageKey();
  localStorage.setItem(key, JSON.stringify([...new Set(puzzleIds)]));
}

function hasMasterBadge() {
  return getUnlockedPuzzles().length >= PUZZLES.length;
}

/* Handle & Ownership Sync */
const userChip = document.getElementById("userChip");
const handleModal = document.getElementById("handleModal");
const handleForm = document.getElementById("handleForm");
const handleInput = document.getElementById("handleInput");
const cancelHandleBtn = document.getElementById("cancelHandleBtn");

function getActiveHandle() {
  const storedHandle = (localStorage.getItem("txtGuideHandle") || "").trim();
  if (storedHandle) return storedHandle;

  const legacyUser = (localStorage.getItem("txtGuideUser") || "").trim();
  if (legacyUser.includes("@")) return legacyUser.split("@")[0];
  return legacyUser || "Starlight";
}

function getBrowserOwnerKey() {
  let key = localStorage.getItem(OWNER_KEY_STORAGE_KEY);
  if (!key) {
    key = `owner-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    localStorage.setItem(OWNER_KEY_STORAGE_KEY, key);
  }
  return key;
}

let supabaseUserId = null;

function getMyOwnerIds() {
  const ids = new Set([getBrowserOwnerKey()]);
  if (supabaseUserId) ids.add(supabaseUserId);
  const email = (localStorage.getItem("txtGuideEmail") || "").trim().toLowerCase();
  if (email) ids.add(email);
  return ids;
}

let currentAccountId = getBrowserOwnerKey();

(async () => {
  try {
    if (typeof supabaseClient !== "undefined" && supabaseClient?.auth) {
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (session?.user?.id) {
        supabaseUserId = session.user.id;
        currentAccountId = session.user.id;
        renderLoungeComments();
      }
    }
  } catch (err) {
    console.warn("Session check skipped:", err);
  }
})();

function updateHandleUI() {
  const currentHandle = getActiveHandle();
  const badgeHtml = hasMasterBadge() ? ` <span class="seeker-pill">★ Star Seeker</span>` : "";

  if (userChip) userChip.innerHTML = `MOA: ${currentHandle}${badgeHtml}`;
  const loungeBadge = document.getElementById("loungeHandleBadge");
  if (loungeBadge) loungeBadge.innerHTML = `MOA: ${currentHandle}${badgeHtml}`;

  const holderName = document.getElementById("badgeHolderName");
  if (holderName) holderName.textContent = currentHandle;
}

function openHandleModal() {
  if (!handleModal) return;
  if (handleInput) {
    handleInput.value = getActiveHandle();
    handleInput.placeholder = `Current: ${getActiveHandle()}`;
  }
  handleModal.hidden = false;
  setTimeout(() => {
    if (handleInput) handleInput.focus();
  }, 0);
}

function closeHandleModal() {
  if (handleModal) handleModal.hidden = true;
}

if (userChip) userChip.addEventListener("click", openHandleModal);
if (cancelHandleBtn) {
  cancelHandleBtn.addEventListener("click", (e) => {
    e.preventDefault();
    closeHandleModal();
  });
}
if (handleModal) {
  handleModal.addEventListener("click", (e) => {
    if (e.target === handleModal) closeHandleModal();
  });
}

if (handleForm && handleInput) {
  handleForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const updated = handleInput.value.trim();
    if (!updated) return;

    localStorage.setItem("txtGuideHandle", updated);
    const accountEmail = localStorage.getItem("txtGuideEmail");
    if (accountEmail) {
      try {
        const savedHandlesByEmail = JSON.parse(localStorage.getItem("txtGuideHandlesByEmail") || "{}");
        savedHandlesByEmail[accountEmail] = updated;
        localStorage.setItem("txtGuideHandlesByEmail", JSON.stringify(savedHandlesByEmail));
      } catch (err) {
        console.warn("Could not save handle map:", err);
      }
    }

    currentAccountId = supabaseUserId || getBrowserOwnerKey();
    updateHandleUI();
    renderLoungeComments();
    closeHandleModal();
  });
}

(async () => {
  try {
    if (typeof supabaseClient !== "undefined" && supabaseClient?.auth) {
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (session?.user?.id) {
        supabaseUserId = session.user.id;
        currentAccountId = session.user.id;
        if (session.user.email && !localStorage.getItem("txtGuideEmail")) {
          localStorage.setItem("txtGuideEmail", session.user.email.trim().toLowerCase());
        }
        renderPuzzles();
        renderLoungeComments();
        updateHandleUI();
      }
    }
  } catch (err) {
    console.warn("Session check skipped:", err);
  }
})();

/* Page 1: Members Showcase */
let activeMemberIndex = -1;
const membersSection = document.getElementById("membersSection");
const thumbRow = document.getElementById("memberThumbRow");
const splitPhotoPane = document.getElementById("splitPhotoPane");
const splitInfoPane = document.getElementById("splitInfoPane");
const slideCounter = document.getElementById("slideCounter");
const closeSplitBtn = document.getElementById("closeSplitBtn");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");

function renderMemberThumbs() {
  if (!thumbRow) return;
  thumbRow.innerHTML = "";
  MEMBERS.forEach((m, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `member-thumb ${idx === activeMemberIndex ? "active" : ""}`;
    btn.innerHTML = `
      <div class="avatar-frame">
        <img src="${m.photo}" alt="${m.name}" onerror="this.remove(); this.parentElement.textContent='${m.initials}';" />
      </div>
      <span class="thumb-name">${m.name}</span>
      <span class="thumb-role">${m.role.split("&")[0].trim()}</span>
    `;
    btn.addEventListener("click", () => {
      if (activeMemberIndex === idx) {
        resetMemberFocus();
      } else {
        selectMember(idx);
      }
    });
    thumbRow.appendChild(btn);
  });
}

function selectMember(idx) {
  if (!membersSection || !splitPhotoPane || !splitInfoPane) return;
  activeMemberIndex = idx;
  const m = MEMBERS[activeMemberIndex];

  if (closeSplitBtn) closeSplitBtn.hidden = false;
  if (slideCounter) slideCounter.textContent = `${activeMemberIndex + 1} / ${MEMBERS.length}`;

  [...thumbRow.children].forEach((el, i) => {
    el.classList.toggle("active", i === activeMemberIndex);
  });

  membersSection.classList.remove("is-focused");
  void membersSection.offsetWidth;
  membersSection.classList.add("is-focused");

  splitPhotoPane.innerHTML = `
    <img src="${m.photo}" alt="${m.fullName}" onerror="this.remove(); this.parentElement.textContent='${m.initials}';" />
  `;

  splitInfoPane.innerHTML = `
    <p class="slide-kicker">${m.slideNo}</p>
    <h3 class="slide-title">${m.name} <span style="font-size:0.95rem;color:#8c98ab;font-weight:500;">(${m.fullName})</span></h3>
    <p class="slide-bio">${m.career}</p>
    <div class="slide-meta">
      <div class="meta-pill"><span>Role</span><strong>${m.role}</strong></div>
      <div class="meta-pill"><span>Birthdate</span><strong>${m.born}</strong></div>
      <div class="meta-pill"><span>Highlight</span><strong>${m.eraNote}</strong></div>
    </div>
    <ul class="member-stats-grid" aria-label="${m.name} Profile Details">
      <li><span class="stat-label">Nationality</span><span class="stat-value">${m.nationality}</span></li>
      <li><span class="stat-label">Animal</span><span class="stat-value">${m.animal}</span></li>
      <li><span class="stat-label">MBTI</span><span class="stat-value">${m.mbti}</span></li>
      <li><span class="stat-label">Blood Type</span><span class="stat-value">${m.bloodType}</span></li>
      <li><span class="stat-label">Zodiac</span><span class="stat-value">${m.zodiac}</span></li>
      <li><span class="stat-label">Trainee</span><span class="stat-value">${m.traineePeriod}</span></li>
      <li><span class="stat-label">Height</span><span class="stat-value">${m.height}</span></li>
    </ul>
    <a class="member-ig-btn" href="${m.igUrl}" target="_blank" rel="noopener noreferrer">
      Official Instagram (${m.igHandle}) ↗
    </a>
  `;
}

function resetMemberFocus() {
  activeMemberIndex = -1;
  if (membersSection) membersSection.classList.remove("is-focused");
  if (closeSplitBtn) closeSplitBtn.hidden = true;
  if (slideCounter) slideCounter.textContent = "Select a member";
  if (thumbRow) {
    [...thumbRow.children].forEach((el) => el.classList.remove("active"));
  }
}

if (closeSplitBtn) closeSplitBtn.addEventListener("click", resetMemberFocus);
if (prevSlideBtn) {
  prevSlideBtn.addEventListener("click", () => {
    const nextIdx = activeMemberIndex <= 0 ? MEMBERS.length - 1 : activeMemberIndex - 1;
    selectMember(nextIdx);
  });
}
if (nextSlideBtn) {
  nextSlideBtn.addEventListener("click", () => {
    const nextIdx = activeMemberIndex < 0 ? 0 : (activeMemberIndex + 1) % MEMBERS.length;
    selectMember(nextIdx);
  });
}

document.addEventListener("keydown", (e) => {
  if (!membersSection) return;

  const activeTag = document.activeElement?.tagName;
  if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") return;

  if (e.key === "ArrowLeft") {
    e.preventDefault();
    const nextIdx = activeMemberIndex <= 0 ? MEMBERS.length - 1 : activeMemberIndex - 1;
    selectMember(nextIdx);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    const nextIdx = activeMemberIndex < 0 ? 0 : (activeMemberIndex + 1) % MEMBERS.length;
    selectMember(nextIdx);
  }
});

/* Protect Member & Banner Images */
document.querySelectorAll(".avatar-frame img, .split-photo-pane img, .hero-group-banner img").forEach((img) => {
  img.addEventListener("contextmenu", (e) => e.preventDefault());
  img.addEventListener("dragstart", (e) => e.preventDefault());
});

/* Global URL Query Params */
const urlParams = new URLSearchParams(window.location.search);

/* Page 2: Discography */
let activeLangFilter = "all";
let discoSearchQuery = urlParams.get("song") || "";
const discoGrid = document.getElementById("discographyGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const discoSearchInput = document.getElementById("discoSearchInput");

if (discoSearchInput && discoSearchQuery) {
  discoSearchInput.value = discoSearchQuery;
}

function renderDiscography() {
  if (!discoGrid) return;
  const sorted = [...DISCOGRAPHY].sort((a, b) => a.date.localeCompare(b.date));
  const query = discoSearchQuery.trim().toLowerCase();

  const filtered = sorted.filter((item) => {
    const matchesLang = activeLangFilter === "all" || item.lang === activeLangFilter;
    if (!matchesLang) return false;
    if (!query) return true;

    const inTitle = item.title.toLowerCase().includes(query);
    const inTrack = item.track.toLowerCase().includes(query);
    const inDate = item.date.toLowerCase().includes(query);
    const inSongs = Array.isArray(item.songs) && item.songs.some((s) => s.toLowerCase().includes(query));
    return inTitle || inTrack || inDate || inSongs;
  });

  discoGrid.innerHTML = "";

  if (!filtered.length) {
    discoGrid.innerHTML = `<p class="lounge-status">No albums or songs matched "${discoSearchQuery}".</p>`;
    return;
  }

  filtered.forEach((rel, idx) => {
    const card = document.createElement("article");
    card.className = "release-card";
    card.style.setProperty("--album-accent", rel.accent || "#f5f7fa");

    const songListHtml = Array.isArray(rel.songs) && rel.songs.length
      ? `<ul class="song-list">${rel.songs.map((s, i) => `<li><span>${i + 1}.</span> ${s}</li>`).join("")}</ul>`
      : "";

    card.innerHTML = `
      <a class="album-cover-link" href="${rel.spotify}" target="_blank" rel="noopener noreferrer" title="${rel.title}">
        <span class="album-cover-badge">#${String(idx + 1).padStart(2, "0")} · ${rel.date}</span>
        <img class="album-cover-img" src="${rel.cover}" alt="${rel.title} cover" />
        <div class="album-hover-prompt"></div>
      </a>
      <div class="release-black-body">
        <div class="release-meta-row">
          <span>${rel.format}</span>
          <span>${rel.lang}</span>
        </div>
        <h3 class="release-title">${rel.title}</h3>
        <p class="release-track">Title / Key Track: ${rel.track}</p>
        <p class="release-info-text">${rel.info}</p>
        ${songListHtml}
      </div>
    `;

    discoGrid.appendChild(card);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeLangFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    renderDiscography();
  });
});

if (discoSearchInput) {
  discoSearchInput.addEventListener("input", (e) => {
    discoSearchQuery = e.target.value;
    renderDiscography();
  });
}

/* Page 3: Weekly Rotating Fun Facts, Trivia Vault & Puzzles */
let activeTriviaFilter = "all";
let triviaSearchQuery = urlParams.get("q") || "";

const weeklyFactsGrid = document.getElementById("weeklyFactsGrid");
const weeklyEditionTag = document.getElementById("weeklyEditionTag");
const triviaGrid = document.getElementById("triviaGrid");
const triviaFilterButtons = document.querySelectorAll(".trivia-filter-btn");
const puzzlesGrid = document.getElementById("puzzlesGrid");
const puzzleProgressBadge = document.getElementById("puzzleProgressBadge");

function getCurrentWeekIndex() {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((now - startOfYear) / 86400000);
  return Math.ceil((days + startOfYear.getDay() + 1) / 7);
}

function renderWeeklyFunFacts() {
  if (!weeklyFactsGrid) return;
  const weekNum = getCurrentWeekIndex();
  if (weeklyEditionTag) {
    weeklyEditionTag.textContent = `WEEK ${weekNum} ROTATION · CHANGES EVERY WEEK`;
  }

  const startIdx = (weekNum * 3) % WEEKLY_FUN_FACTS.length;
  const picked = [];
  for (let i = 0; i < 3; i++) {
    picked.push(WEEKLY_FUN_FACTS[(startIdx + i) % WEEKLY_FUN_FACTS.length]);
  }

  weeklyFactsGrid.innerHTML = picked
    .map(
      (fact) => `
      <article class="fact-card">
        <span class="fact-tag">${fact.tag}</span>
        <h3>${fact.title}</h3>
        <p>${fact.body}</p>
      </article>
    `
    )
    .join("");
}

function renderTriviaVault() {
  if (!triviaGrid) return;
  const q = triviaSearchQuery.trim().toLowerCase();

  const items = TRIVIA_VAULT.filter((t) => {
    const matchesCat = activeTriviaFilter === "all" || t.category === activeTriviaFilter;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      t.tag.toLowerCase().includes(q) ||
      t.body.toLowerCase().includes(q)
    );
  });

  if (!items.length) {
    triviaGrid.innerHTML = `<p class="lounge-status">No trivia matched "${triviaSearchQuery}".</p>`;
    return;
  }

  triviaGrid.innerHTML = items
    .map(
      (item) => `
      <article class="trivia-card">
        <span class="trivia-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </article>
    `
    )
    .join("");
}

triviaFilterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTriviaFilter = btn.dataset.tfilter;
    triviaFilterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    renderTriviaVault();
  });
});

function renderPuzzles() {
  if (!puzzlesGrid) return;
  const unlocked = getUnlockedPuzzles();
  if (puzzleProgressBadge) {
    puzzleProgressBadge.textContent = `${unlocked.length} / ${PUZZLES.length} Unlocked`;
  }

  const masterBadgeCard = document.getElementById("masterBadgeCard");
  if (masterBadgeCard) {
    masterBadgeCard.hidden = !hasMasterBadge();
  }
  updateHandleUI();

  puzzlesGrid.innerHTML = "";
  PUZZLES.forEach((p) => {
    const isSolved = unlocked.includes(p.id);
    const card = document.createElement("article");
    card.className = `puzzle-card ${isSolved ? "unlocked" : ""}`;

    card.innerHTML = `
      <span class="fact-tag">${p.codeLabel} · ${isSolved ? "UNLOCKED" : "LOCKED"}</span>
      <h3>${p.title}</h3>
      <p class="puzzle-question">${p.question}</p>
      <p class="puzzle-hint">${p.hint}</p>
      ${
        isSolved
          ? `<div class="secret-lore-box"><strong>${p.secretTitle}</strong><br/>${p.secretLore}</div>`
          : `
          <form class="puzzle-form">
            <input type="text" class="puzzle-input" placeholder="Enter answer..." required />
            <button type="submit" class="puzzle-btn">Unlock</button>
          </form>
          <p class="puzzle-feedback" aria-live="polite"></p>
        `
      }
    `;

    if (!isSolved) {
      const form = card.querySelector(".puzzle-form");
      const input = card.querySelector(".puzzle-input");
      const feedback = card.querySelector(".puzzle-feedback");

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const guess = input.value.trim().toLowerCase();
        if (p.answers.includes(guess)) {
          const updated = [...new Set([...getUnlockedPuzzles(), p.id])];
          saveUnlockedPuzzles([...getUnlockedPuzzles(), p.id]);
          renderPuzzles();
          renderLoungeComments();
        } else {
          feedback.textContent = "Incorrect cipher. Check the hint and try again!";
        }
      });
    }

    puzzlesGrid.appendChild(card);
  });
}

/* Smart Global Top-Nav Search */
const globalNavSearch = document.getElementById("globalNavSearch");

function findMemberIndexByQuery(query) {
  const q = query.trim().toLowerCase();
  if (!q) return -1;
  return MEMBERS.findIndex(
    (m) =>
      m.name.toLowerCase().includes(q) ||
      m.fullName.toLowerCase().includes(q) ||
      (q === "kai" && m.name.toLowerCase() === "hueningkai")
  );
}

function hasDiscographyMatch(query) {
  const q = query.trim().toLowerCase();
  if (!q) return false;
  return DISCOGRAPHY.some(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.track.toLowerCase().includes(q) ||
      item.date.toLowerCase().includes(q) ||
      (Array.isArray(item.songs) && item.songs.some((s) => s.toLowerCase().includes(q)))
  );
}

function executeGlobalSearch(rawQuery) {
  const query = rawQuery.trim();
  if (!query) return;

  const memberIdx = findMemberIndexByQuery(query);
  if (memberIdx !== -1) {
    if (membersSection) {
      selectMember(memberIdx);
      membersSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = `Dashboard_v3.html?member=${encodeURIComponent(MEMBERS[memberIdx].name)}`;
    }
    return;
  }

  if (hasDiscographyMatch(query)) {
    if (discoGrid) {
      discoSearchQuery = query;
      if (discoSearchInput) discoSearchInput.value = query;
      renderDiscography();
      discoGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = `discog_v2.html?song=${encodeURIComponent(query)}`;
    }
    return;
  }

  if (triviaGrid) {
    triviaSearchQuery = query;
    renderTriviaVault();
    triviaGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = `trivia.html?q=${encodeURIComponent(query)}`;
  }
}

if (globalNavSearch) {
  const initialQuery = urlParams.get("member") || urlParams.get("song") || urlParams.get("q") || "";
  if (initialQuery) globalNavSearch.value = initialQuery;

  globalNavSearch.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeGlobalSearch(globalNavSearch.value);
    }
  });
}

/* Scroll Controls */
const scrollTopBtn = document.getElementById("scrollTopBtn");
const scrollBottomBtn = document.getElementById("scrollBottomBtn");

function updateScrollButtons() {
  if (!scrollTopBtn || !scrollBottomBtn) return;
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  scrollTopBtn.disabled = scrollY <= 40;
  scrollBottomBtn.disabled = maxScroll - scrollY <= 40;
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
if (scrollBottomBtn) {
  scrollBottomBtn.addEventListener("click", () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" }));
}

window.addEventListener("scroll", updateScrollButtons, { passive: true });
window.addEventListener("resize", updateScrollButtons);
updateScrollButtons();

/* MOA Lounge Comsec */
const moaCommentForm = document.getElementById("moaCommentForm");
const moaCommentTopic = document.getElementById("moaCommentTopic");
const moaCommentBody = document.getElementById("moaCommentBody");
const moaCharCount = document.getElementById("moaCharCount");
const moaCommentsList = document.getElementById("moaCommentsList");

let editingCommentId = null;

function getCurrentAccountKey() {
  const email = (localStorage.getItem("txtGuideEmail") || "").trim().toLowerCase();
  if (email) return `email:${email}`;
  if (supabaseUserId) return `uid:${supabaseUserId}`;
  return `guest:${getBrowserOwnerKey()}`;
}

function getMyOwnerIds() {
  const ids = new Set([
    getCurrentAccountKey(),
    getBrowserOwnerKey()
  ]);
  const email = (localStorage.getItem("txtGuideEmail") || "").trim().toLowerCase();
  if (email) {
    ids.add(email);
    ids.add(`email:${email}`);
  }
  if (supabaseUserId) {
    ids.add(supabaseUserId);
    ids.add(`uid:${supabaseUserId}`);
  }
  return ids;
}

function isCommentOwner(item) {
  if (!item) return false;
  const myIds = getMyOwnerIds();
  if (item.authorId) {
    return myIds.has(String(item.authorId).trim().toLowerCase()) || myIds.has(item.authorId);
  }
  const currentHandle = getActiveHandle().trim().toLowerCase();
  const itemHandle = (item.handle || "").trim().toLowerCase();
  return Boolean(currentHandle) && itemHandle === currentHandle;
}

function getLoungeComments() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOUNGE_STORAGE_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    let migrated = false;
    const normalized = raw.map((item, idx) => {
      if (!item.id) migrated = true;
      return {
        id: item.id || `cmt-${idx}-${Math.random().toString(36).slice(2, 9)}`,
        authorId: item.authorId || null,
        handle: item.handle || "Starlight",
        topic: item.topic || "General",
        body: item.body || "",
        edited: Boolean(item.edited)
      };
    });
    if (migrated) saveLoungeComments(normalized);
    return normalized;
  } catch {
    return [];
  }
}

function saveLoungeComments(comments) {
  localStorage.setItem(LOUNGE_STORAGE_KEY, JSON.stringify(comments));
}

function isCommentOwner(item) {
  if (!item) return false;
  const myIds = getMyOwnerIds();

  if (item.authorId) {
    return myIds.has(item.authorId);
  }

  // Fallback for legacy comments saved before authorId existed
  const currentHandle = getActiveHandle().trim().toLowerCase();
  const itemHandle = (item.handle || "").trim().toLowerCase();
  return Boolean(currentHandle) && itemHandle === currentHandle;
}

function handleSaveEdit(commentId, newBody) {
  const trimmed = newBody.trim();
  if (!trimmed) return;
  const updated = getLoungeComments().map((item) =>
    String(item.id) === String(commentId) && isCommentOwner(item)
      ? { ...item, body: trimmed, edited: true }
      : item
  );
  saveLoungeComments(updated);
  editingCommentId = null;
  renderLoungeComments();
}

function handleDeleteComment(commentId) {
  const target = getLoungeComments().find((item) => String(item.id) === String(commentId));
  if (!target || !isCommentOwner(target)) return;

  if (!window.confirm("Delete this comment?")) return;
  const remaining = getLoungeComments().filter((item) => String(item.id) !== String(commentId));
  saveLoungeComments(remaining);
  if (String(editingCommentId) === String(commentId)) editingCommentId = null;
  renderLoungeComments();
}

function renderLoungeComments() {
  if (!moaCommentsList) return;
  const selectedTopic = moaCommentTopic ? moaCommentTopic.value : "General";
  const comments = getLoungeComments().filter((item) => (item.topic || "General") === selectedTopic);

  moaCommentsList.innerHTML = "";
  if (!comments.length) {
    moaCommentsList.innerHTML = `<p class="lounge-status">No discussions in ${selectedTopic} yet. Be the first MOA to post!</p>`;
    return;
  }

  comments.forEach((item) => {
    const isOwner = isCommentOwner(item);
    const isEditing = isOwner && String(editingCommentId) === String(item.id);

    const card = document.createElement("article");
    card.className = "lounge-card";

    const head = document.createElement("div");
    head.className = "lounge-card-head";

    const authorWrap = document.createElement("div");
    authorWrap.className = "lounge-author-wrap";

    const author = document.createElement("span");
    author.className = "lounge-author";
    author.textContent = `MOA: ${item.handle}`;
    authorWrap.appendChild(author);

    if (hasMasterBadge() && isOwner) {
      const seekerTag = document.createElement("span");
      seekerTag.className = "seeker-pill";
      seekerTag.textContent = "★ Star Seeker";
      authorWrap.appendChild(seekerTag);
    }

    if (item.edited) {
      const editedBadge = document.createElement("span");
      editedBadge.className = "lounge-edited-tag";
      editedBadge.textContent = "(edited)";
      authorWrap.appendChild(editedBadge);
    }


    const actions = document.createElement("div");
    actions.className = "lounge-card-actions";

    const topic = document.createElement("span");
    topic.className = "lounge-topic-tag";
    topic.textContent = item.topic;
    actions.appendChild(topic);
    
      if (item.subtag) {
       const subtagBadge = document.createElement("span");
       subtagBadge.className = "lounge-subtag-pill";
       subtagBadge.textContent = item.subtag;
       actions.appendChild(subtagBadge);
      }

    if (isOwner) {
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "lounge-action-btn";
      editBtn.textContent = isEditing ? "Cancel" : "Edit";
      editBtn.addEventListener("click", (e) => {
        e.preventDefault();
        editingCommentId = isEditing ? null : item.id;
        renderLoungeComments();
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "lounge-action-btn delete";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", (e) => {
        e.preventDefault();
        handleDeleteComment(item.id);
      });

      actions.append(editBtn, deleteBtn);
    }

    head.append(authorWrap, actions);
    card.appendChild(head);

    if (isEditing) {
      const editForm = document.createElement("form");
      editForm.className = "lounge-edit-form";

      const editInput = document.createElement("textarea");
      editInput.className = "lounge-edit-textarea";
      editInput.rows = 2;
      editInput.maxLength = 300;
      editInput.value = item.body;
      editInput.required = true;

      const saveBtn = document.createElement("button");
      saveBtn.type = "submit";
      saveBtn.className = "lounge-save-btn";
      saveBtn.textContent = "Save";

      editForm.addEventListener("submit", (e) => {
        e.preventDefault();
        handleSaveEdit(item.id, editInput.value);
      });

      editForm.append(editInput, saveBtn);
      card.appendChild(editForm);
    } else {
      const body = document.createElement("p");
      body.className = "lounge-card-body";
      body.textContent = item.body;
      card.appendChild(body);
    }

    moaCommentsList.appendChild(card);
  });
}

if (moaCommentTopic) {
  moaCommentTopic.addEventListener("change", () => {
    editingCommentId = null;
    if (moaCommentBody) {
      moaCommentBody.placeholder =
        moaCommentTopic.value === "Trivia, Quiz & Facts"
          ? "Share a trivia question, quiz riddle, or TUBATU fun fact..."
          : "Drop your thoughts on Perfect Storm, eras, or theories...";
    }
    renderLoungeComments();
  });
}

if (moaCommentTopic) {
  moaCommentTopic.addEventListener("change", () => {
    editingCommentId = null;
    const isTriviaTopic = moaCommentTopic.value === "Trivia, Quiz & Facts";
  });
}
const moaCommentSubtag = document.getElementById("moaCommentSubtag");

if (moaCommentTopic) {
  moaCommentTopic.addEventListener("change", () => {
    editingCommentId = null;
    const isTriviaTopic = moaCommentTopic.value === "Trivia, Quiz & Facts";

    if (moaCommentSubtag) {
      moaCommentSubtag.hidden = !isTriviaTopic;
    }
    if (moaCommentBody) {
      moaCommentBody.placeholder = isTriviaTopic
        ? "Share a trivia question, quiz riddle, or TUBATU fun fact..."
        : "Drop your thoughts on Perfect Storm, eras, or theories...";
    }
    renderLoungeComments();
  });
}

if (moaCommentForm && moaCommentBody) {
  moaCommentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const body = moaCommentBody.value.trim();
    if (!body) return;

    const ownerId = getCurrentAccountKey();
    currentAccountId = ownerId;
    const isTriviaTopic = moaCommentTopic && moaCommentTopic.value === "Trivia, Quiz & Facts";

    const comments = getLoungeComments();
    comments.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      authorId: ownerId,
      handle: getActiveHandle(),
      topic: moaCommentTopic ? moaCommentTopic.value : "General",
      subtag: isTriviaTopic && moaCommentSubtag ? moaCommentSubtag.value : null,
      body,
      edited: false
    });

    saveLoungeComments(comments);
    moaCommentBody.value = "";
    if (moaCharCount) moaCharCount.textContent = "0 / 300";
    renderLoungeComments();
  });
}

/* Initialize Active Page Modules & Handle Redirected Search Targets */
renderMemberThumbs();
renderDiscography();
renderWeeklyFunFacts();
renderTriviaVault();
renderPuzzles();
renderLoungeComments();
updateHandleUI();

const targetMember = urlParams.get("member");
if (targetMember && membersSection) {
  const idx = findMemberIndexByQuery(targetMember);
  if (idx !== -1) {
    selectMember(idx);
    setTimeout(() => membersSection.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  }
}

if (urlParams.get("song") && discoGrid) {
  setTimeout(() => discoGrid.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
}
  
if (urlParams.get("q") && triviaGrid) {
  setTimeout(() => triviaGrid.scrollIntoView({ behavior: "smooth", block: "start" }), 120); 
}