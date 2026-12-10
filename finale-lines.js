'use strict';
const FINALE_SCRIPTS={
  "wukong": {
    "entranceArt": "assets/wukong.webp",
    "actionArt": "assets/wukong-action.webp",
    "credit": "改編台詞 · 非原著引文",
    "creditEn": "Adapted dialogue · Not a quotation",
    "lines": [
      {
        "zh": "只有苦練七十二變，才能笑對八十一難。",
        "en": "Only by mastering the seventy-two transformations can I face the eighty-one trials with a smile.",
        "audio": "story-audio/release-20261210-wukong-1.mp3"
      }
    ],
    "voice": "Google AI Studio / user-provided audition",
    "syncLines": true
  },
  "nuwa": {
    "entranceArt": "assets/nuwa.webp",
    "lines": [
      {
        "zh": "煉五色石以補蒼天，斷鼇足以立四極，殺黑龍以濟冀州，積蘆灰以止淫水。",
        "en": "I refine five-colored stones to mend the sky, use the giant turtle’s legs to support the four corners, slay the black dragon to save Jizhou, and heap up reed ashes to stop the floods.",
        "audio": "story-audio/release-20261210-nuwa-1.mp3"
      }
    ],
    "sprite": "assets/nuwa-states.webp",
    "duration": 7200,
    "voice": "Helena / ElevenLabs",
    "rate": "78%",
    "pitch": "-5%",
    "credit": "《淮南子・覽冥訓》古文節錄 · 演出改為角色自述",
    "creditEn": "Passage from Huainanzi · Performed in the character’s voice",
    "syncLines": true
  },
  "houyi": {
    "entranceArt": "assets/houyi.webp",
    "lines": [
      {
        "zh": "受天帝與堯王之託，我來為天下蒼生求一個公道！",
        "en": "Entrusted by the Heavenly Emperor and King Yao, I come to seek justice for all living beings!",
        "audio": "story-audio/release-20261210-houyi-1.mp3"
      }
    ],
    "sprite": "assets/houyi-states.webp",
    "duration": 6200,
    "voice": "Grady / ElevenLabs",
    "rate": "87%",
    "pitch": "-5%",
    "syncLines": true,
    "releaseOnEnd": true
  },
  "nezha": {
    "entranceArt": "assets/nezha.webp",
    "actionArt": "assets/nezha-action.webp",
    "credit": "改編台詞 · 非原著引文",
    "creditEn": "Adapted dialogue · Not a quotation",
    "lines": [
      {
        "zh": "若前方無路，我便踏出一條路；若天理不容，我便逆轉這乾坤！",
        "en": "If there is no road ahead, I will make one. If Heaven denies me, I will turn this world around.",
        "audio": "story-audio/release-20261210-nezha-1.mp3"
      }
    ],
    "voice": "Zeno / Google AI Studio",
    "syncLines": true
  },
  "change": {
    "entranceArt": "assets/change.webp",
    "lines": [
      {
        "zh": "逢蒙逼人太甚，這不死藥絕不能落入壞人手中！",
        "en": "Peng Meng has gone too far. This elixir must never fall into the wrong hands!",
        "audio": "story-audio/release-20261210-change-1.mp3"
      }
    ],
    "sprite": "assets/change-states.webp",
    "duration": 6500,
    "voice": "Google AI Studio / user-provided audition",
    "rate": "94%",
    "pitch": "+3%",
    "syncLines": true
  },
  "snake-bride": {
    "entranceArt": "assets/snake-bride.webp",
    "transformArt": "assets/snake-bride-prince-seal.webp",
    "duration": 7200,
    "voice": "Microsoft Zhiwei / zh-TW",
    "credit": "百步蛇對新娘說 · 使用者指定故事台詞",
    "creditEn": "The snake speaks to his bride · User-selected story dialogue",
    "lines": [
      {
        "zh": "對不起，因為我要保護祖先的山林，",
        "en": "I’m sorry. I needed to protect the forests of my ancestors,",
        "audio": "story-audio/release-20261210-snake-bride-1.mp3"
      },
      {
        "zh": "所以才會變成百步蛇，",
        "en": "so I took the form of a hundred-pacer snake.",
        "audio": "story-audio/release-20261210-snake-bride-2.mp3"
      },
      {
        "zh": "現在，請讓我好好地保護、照顧你吧！",
        "en": "Now, please let me protect you and care for you!",
        "audio": "story-audio/release-20261210-snake-bride-3.mp3"
      }
    ]
  },
  "tsou": {
    "entranceArt": "assets/tsou.webp",
    "transformArt": "assets/tsou-ancestors-seal.webp",
    "duration": 7200,
    "narrator": true,
    "credit": "原創中文旁白 · 非族語或傳統語錄",
    "creditEn": "Original Mandarin narration · Not a traditional quotation",
    "lines": [
      {
        "zh": "讀懂故事，也學著尊重每一片土地的記憶。",
        "en": "As we understand stories, we learn to respect the memories of each land.",
        "audio": "story-audio/release-20261210-tsou-1.mp3"
      }
    ],
    "voice": "Fraser / ElevenLabs",
    "syncLines": true
  },
  "kavalan": {
    "entranceArt": "assets/kavalan.webp",
    "lines": [
      {
        "zh": "隔著海，仍然記得你；讓故事留在山海之間。",
        "en": "Across the sea, I still remember you. Let our story stay between the mountains and the sea.",
        "audio": "story-audio/release-20261210-kavalan-1.mp3"
      }
    ],
    "voice": "Isla / ElevenLabs",
    "syncLines": true
  },
  "daji": {
    "narrator": false,
    "lines": [
      {
        "zh": "禍國妖姬？",
        "en": "A temptress who ruined a kingdom?",
        "audio": "story-audio/release-20261210-daji-1.mp3"
      },
      {
        "zh": "可笑！",
        "en": "Absurd!",
        "audio": "story-audio/release-20261210-daji-2.mp3"
      },
      {
        "zh": "我妲己披甲執鉞、征伐四方之時，",
        "en": "When I, Daji, took up my armor and battle-axe and marched to war,",
        "audio": "story-audio/release-20261210-daji-3.mp3"
      },
      {
        "zh": "天下諸侯皆為手下敗將！",
        "en": "the lords of the realm fell before me!",
        "audio": "story-audio/release-20261210-daji-4.mp3"
      }
    ],
    "voice": "Tavi / Google AI Studio",
    "rate": "94%",
    "pitch": "-3%",
    "duration": 8000,
    "intro": {
      "zh": "妲己不必只有「禍國妖姬」一種面貌。黃銘崇參照婦好等商代王后的資料，推測妲己也可能領兵作戰。本作據此重塑披甲執鉞的女將，讓她為自己發聲；這是依學術推論創作的角色，並非已獲證實的完整生平。",
      "en": "Daji need not be defined as a destructive temptress. Drawing on evidence about Shang queens such as Fu Hao, Huang Ming-chong proposes that Daji may also have commanded troops. Inspired by this interpretation, we reimagine her as an armored commander who speaks for herself—not as a fully verified biography.",
      "url": "https://research.sinica.edu.tw/ancient-china-shang-woman-daji/"
    },
    "credit": "依學術推論重塑 · 台詞為創作",
    "creditEn": "Scholarly-informed reimagining · Original dialogue",
    "entranceArt": "assets/daji-illusion.webp",
    "commandSprite": "assets/daji-command-states.webp",
    "introAfter": true,
    "commanderArt": "assets/daji-armored.webp",
    "syncLines": true
  },
  "yubao": {
    "lines": [
      {
        "zh": "嗯啊，謝謝你陪我一起長大，我們還要繼續闖關！",
        "en": "Mm-ah! Thank you for helping me grow. Let’s keep going on adventures!",
        "audio": "story-audio/release-20261210-yubao-1.mp3"
      }
    ],
    "voice": "Xiaoyi / Microsoft",
    "syncLines": true
  },
  "yubao-full": {
    "entranceArt": "assets/yubao.webp",
    "voice": "Xiaoyi / Microsoft",
    "rate": "87%",
    "pitch": "+7%",
    "duration": 7200,
    "lines": [
      {
        "zh": "九段故事，九份勇氣，都在這本書裡發光。好開心有你的陪伴。",
        "en": "Nine stories and nine kinds of courage shine within this book. I’m so happy to have you by my side.",
        "audio": "story-audio/release-20261210-yubao-full-1.mp3"
      }
    ],
    "syncLines": true
  }
};
