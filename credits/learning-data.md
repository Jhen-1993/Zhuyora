# Zhuyora learning data / 學習資料

## Pronunciation / 發音

The library maps 1,224 syllables. 1155 combination recordings now use Microsoft HsiaoChenNeural (zh-TW) at the provider's normal speaking rate (+0%) and pitch (+0 Hz), stored as pronunciation/normal-dec11-*.mp3. They are complete, untrimmed recordings. No time stretching, pitch shifting, or slowing is applied. The exact 大 (ㄉㄚˋ) sample approved by the site owner is included. This sample approval does not imply that every recording has received human phonetic review.

44 uncommon or context-dependent readings still use the previous recordings pending review. This release does not certify the whole library's pronunciation. The original single-symbol Ministry recordings audio/F1.WAV–F37.WAV are unchanged, including first-tone ㄚ、ㄧ、ㄨ. No Ministry audio was cropped or altered.

組合發音使用正常語速的臺灣華語合成音；未拉長、變調或剪掉音節。單個注音保留教育部原始錄音。仍有 44 個罕見或需上下文判斷的讀音保留舊錄音待校對；全庫尚未逐音由華語教師聽審。22 個輕聲音節使用 CNS11643 全字庫女聲單音，按輕聲音節編號配對；只轉換為瀏覽器相容的 PCM16 WAV，不剪裁、不拉長、不改變音高或速度。

Neutral-tone update: 22 isolated female syllable recordings from CNS11643, matched by explicit neutral-tone filenames (F_lo5.wav, etc.), replace the rejected sentence synthesis. Only sample-format conversion to PCM16 WAV is applied, preserving sample rate, channels, duration and full onset/tail. No time stretching, pitch shifting or trimming. Source mappings: [neutral-audio-sources.json](neutral-audio-sources.json).

來源出處：數位發展部，CNS11643中文標準交換碼全字庫網站，https://www.cns11643.gov.tw 。依政府資料開放授權條款第 1 版利用；授權聲明：https://www.cns11643.gov.tw/pageView.jsp?ID=59 。本站為獨立學習網站，來源機關未背書本站。

## Homophones and English / 同音字與英文

`homophones.js` is an adapted selection of CC-CEDICT (MDBG / CC-CEDICT contributors, release 2026-11-14), with phonetic matching checked against the Taiwan Ministry of Education dictionary. English senses were selected and shortened; entries were ordered using FrequencyWords traditional Chinese subtitle counts (2018). Both CC-CEDICT and FrequencyWords content use **CC BY-SA 4.0**. This derived `homophones.js` is distributed under the same license.

- CC-CEDICT: https://www.mdbg.net/chinese/dictionary?page=cc-cedict
- FrequencyWords, Hermit Dave: https://github.com/hermitdave/FrequencyWords
- Data: https://github.com/hermitdave/FrequencyWords/blob/master/content/2018/zh_tw/zh_tw_50k.txt
- License: https://creativecommons.org/licenses/by-sa/4.0/

Frequency is a guide drawn from subtitles, not a representative universal ranking of everyday Taiwanese Mandarin. Character counts cannot distinguish pronunciations, so polyphonic character ranking uses matching word usages rather than total character counts. Rare readings may have only dictionary examples. Dictionary English can contain advanced senses and is not a graded curriculum.

同音字排序參考字幕詞頻，並非通用字頻排名；多音字優先使用符合目前讀音的詞語。部分讀音只有少量例字，無足夠常用例字時不硬湊三個。英文詞庫涵蓋較進階字義。

`usage-curated.js` and `lessons.js` contain Zhuyora's beginner teaching choices and original bilingual examples. The selected characters are learning suggestions, not statistical “top three” claims. Word pronunciation appears in pinyin as supplementary reading help. Connected speech may change tones, for example 你好 nǐ hǎo is usually spoken ní hǎo. Written citation tones remain visible.

## Curriculum design / 課程設計

Six introductory lessons use visible examples and articulatory cues, followed by two-choice practice, unlimited replay, hints, and retries. Mini games draw only from completed lessons. This is an introductory sequence, not a complete Mandarin course or a validated proficiency assessment. Self-repetition does not record the microphone or automatically grade pronunciation.

Design reference: ACTFL Proficiency Guidelines 2024, Novice listening (familiar and rehearsed material, repetition, visual support). https://www.actfl.org/uploads/files/general/Resources-Publications/ACTFL_Proficiency_Guidelines_2024.pdf

## Ministry data / 教育部資料

Source: Ministry of Education, R.O.C., Concised Mandarin Dictionary, 2014_20260929. https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html

Original selected records and original terms are retained in this credits directory. The Ministry data remains under its own CC BY-ND 3.0 TW terms. Zhuyora is an independent website.

Playback update: normal speed only, two complete passes separated by 650 ms by default. Repetition is adjustable; the obsolete saved 0.75x preference is ignored. Lessons and quizzes wait for the playback sequence to finish. Capitalized CC-CEDICT readings are retained, including 佛 (fo2). Background is solid cream.

2026-12-11: ㄚ（一聲）改用未修改的教育部符號錄音 audio/F22.WAV，取代發聲過短的合成音。自由拼音翻頁時播放目前有效組合，聲調卡依目前組合發音。
The first-tone ㄚ lesson uses the unchanged Ministry of Education symbol recording. Tone-card playback follows the selected syllable.

2026-12-11 guided update: ㄚ、ㄧ、ㄨ use unchanged Ministry recordings F22/F35/F36. Twelve other guided syllables now use Microsoft HsiaoChenNeural (zh-TW), regenerated at normal speaking rate. These are synthetic examples, not human teacher recordings. The same revised complete syllables are used in free blending. Teaching sequences play each separate symbol file and then the complete syllable; quiz questions play only the complete syllable.
