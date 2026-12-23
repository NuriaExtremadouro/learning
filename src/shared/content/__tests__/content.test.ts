// Safety net for content authoring: run `npm run test` after editing files in `content/`.
// Unlike every other test, this one reads the REAL files in `content/` (the setup mocks `../data` with fixtures).
import { describe, expect, it, vi } from 'vitest'
import { conjugate, hasKnownEnding } from '../conjugation'

const {
  courseEntries,
  courseSentenceSets,
  grammarSentenceSets,
  grammarTopics,
  markdownFiles,
  tags,
  verbBases,
  verbForms,
  verbSets,
  vocabularyWords,
  wordSets,
} =
  await vi.importActual<typeof import('../data')>('../data')

function getMarkdown(folder: string, id: string): string | undefined {
  return markdownFiles[`/content/${folder}/${id}/es.md`]
}

function duplicates(ids: string[]): string[] {
  return ids.filter((id, index) => ids.indexOf(id) !== index)
}

describe('content', () => {
  it('has unique ids in every list', () => {
    expect(duplicates(grammarTopics.map((item) => item.id))).toEqual([])
    expect(duplicates(tags.map((item) => item.id))).toEqual([])
    expect(duplicates(vocabularyWords.map((item) => item.id))).toEqual([])
    expect(duplicates(wordSets.map((item) => item.id))).toEqual([])
    expect(duplicates(courseEntries.map((item) => item.id))).toEqual([])
    expect(duplicates(verbSets.map((item) => item.id))).toEqual([])
    expect(duplicates(verbForms.map((item) => item.id))).toEqual([])
    expect(duplicates(courseSentenceSets.map((item) => item.id))).toEqual([])
    expect(duplicates(grammarSentenceSets.map((item) => item.id))).toEqual([])
    for (const set of wordSets) {
      expect(duplicates(set.words.map((word) => word.id)), `word set "${set.id}"`).toEqual([])
    }
  })

  it('has unique word ids across words.ts, every word set and every verb set (D29)', () => {
    const allIds = [
      ...vocabularyWords,
      ...wordSets.flatMap((set) => set.words),
      ...verbSets.flatMap((set) => set.verbs),
    ].map((word) => word.id)
    expect(duplicates(allIds)).toEqual([])
  })

  // The meaning is the prompt in Study and Write, and an answer in Match, so it must point to a single word (D29).
  // Per list: a word set may repeat a Vocabulary word, but no list may repeat a meaning.
  it('has unique Spanish meanings in words.ts and inside each word set (D29)', () => {
    expect(duplicates(vocabularyWords.map((word) => word.meaning.es))).toEqual([])
    for (const set of wordSets) {
      expect(duplicates(set.words.map((word) => word.meaning.es)), `word set "${set.id}"`).toEqual([])
    }
  })

  it('has a Spanish markdown file for every grammar topic', () => {
    for (const topic of grammarTopics) {
      expect(getMarkdown('grammar/topics', topic.id), `content/grammar/topics/${topic.id}/es.md`).toBeTruthy()
    }
  })

  it('has a Spanish markdown file for every grammar lesson in the Course', () => {
    for (const entry of courseEntries.filter((item) => item.type === 'grammar-lesson')) {
      expect(getMarkdown('course/lessons', entry.id), `content/course/lessons/${entry.id}/es.md`).toBeTruthy()
    }
  })

  it('points every Course vocabulary entry to an existing word set', () => {
    const setIds = new Set(wordSets.map((set) => set.id))
    for (const entry of courseEntries) {
      if (!('wordSetId' in entry)) continue
      expect(setIds.has(entry.wordSetId), `entry "${entry.id}" uses unknown word set "${entry.wordSetId}"`).toBe(true)
    }
  })

  it('uses only tags defined in tags.ts and gives every word at least one tag', () => {
    const tagIds = new Set(tags.map((tag) => tag.id))
    for (const word of vocabularyWords) {
      expect(word.tags.length, `word "${word.id}" has no tags`).toBeGreaterThan(0)
      for (const tag of word.tags) {
        expect(tagIds.has(tag), `word "${word.id}" uses unknown tag "${tag}"`).toBe(true)
      }
    }
  })

  it('gives every word a Spanish meaning and kana', () => {
    const allWords = [...vocabularyWords, ...wordSets.flatMap((set) => set.words), ...verbSets.flatMap((set) => set.verbs)]
    for (const word of allWords) {
      expect(word.meaning.es.trim(), `word "${word.id}" meaning`).not.toBe('')
      expect(word.kana.trim(), `word "${word.id}" kana`).not.toBe('')
    }
  })

  it('leaves out kanji for words written only in kana (no empty string)', () => {
    const allWords = [...vocabularyWords, ...wordSets.flatMap((set) => set.words), ...verbSets.flatMap((set) => set.verbs)]
    for (const word of allWords) {
      if ('kanji' in word) expect(word.kanji?.trim(), `word "${word.id}": remove \`kanji: ''\``).toBeTruthy()
    }
  })
})

// grammar-verbs (D32). These check the REAL conjugation rules in content/grammar/conjugation/.
describe('verbs', () => {
  const rules: VerbRules = { bases: verbBases, forms: verbForms }

  it('gives every verb an ending that matches its type, in kana and kanji', () => {
    for (const verb of verbSets.flatMap((set) => set.verbs)) {
      expect(hasKnownEnding(verb, verbBases), `verb "${verb.id}" (${verb.kana}, ${verb.type})`).toBe(true)
    }
  })

  it('points every variant to existing forms', () => {
    const ids = new Set(verbForms.map((form) => form.id))
    for (const form of verbForms) {
      if (!form.derived) continue
      expect(ids.has(form.derived.of), `form "${form.id}" uses unknown "${form.derived.of}"`).toBe(true)
      expect(ids.has(form.derived.as), `form "${form.id}" uses unknown "${form.derived.as}"`).toBe(true)
    }
  })

  it('points every grammar-verbs entry to existing verb sets and forms, with at least one question', () => {
    const setIds = new Set(verbSets.map((set) => set.id))
    const formIds = new Set(verbForms.map((form) => form.id))
    for (const entry of courseEntries) {
      if (entry.type !== 'grammar-verbs') continue
      for (const id of entry.verbSetIds) expect(setIds.has(id), `entry "${entry.id}" uses unknown verb set "${id}"`).toBe(true)
      for (const id of entry.forms) expect(formIds.has(id), `entry "${entry.id}" uses unknown form "${id}"`).toBe(true)
      expect(Number.isInteger(entry.questionCount) && entry.questionCount >= 1, `entry "${entry.id}" questionCount`).toBe(true)
      const verbs = verbSets.filter((set) => entry.verbSetIds.includes(set.id)).flatMap((set) => set.verbs)
      const pairs = verbs.flatMap((verb) => entry.forms.filter((form) => conjugate(verb, form, rules)))
      expect(pairs.length, `entry "${entry.id}" has no possible question`).toBeGreaterThan(0)
    }
  })

  const v = (kana: string, type: VerbType, kanji?: string): Verb => ({ id: kana, meaning: { es: kana }, kana, kanji, type })
  const taberu = v('たべる', 'ichidan', '食べる')
  const kaeru = v('かえる', 'godan', '帰る')
  const benkyou = v('べんきょうする', 'suru', '勉強する')
  const kuru = v('くる', 'kuru', '来る')
  const iku = v('いく', 'iku', '行く')
  const aru = v('ある', 'aru')
  const irassharu = v('いらっしゃる', 'irassharu')
  const kudasaru = v('くださる', 'kudasaru', '下さる')

  // [verb, form, kana, kanji]
  const expected: [Verb, string, string, string?][] = [
    // Ichidan: every base and every form
    [taberu, 'base-1', 'たべ', '食べ'],
    [taberu, 'base-2', 'たべ', '食べ'],
    [taberu, 'base-3', 'たべる', '食べる'],
    [taberu, 'base-4', 'たべれ', '食べれ'],
    [taberu, 'base-5', 'たべよう', '食べよう'],
    [taberu, 'base-te', 'たべて', '食べて'],
    [taberu, 'base-ta', 'たべた', '食べた'],
    [taberu, 'polite-present', 'たべます', '食べます'],
    [taberu, 'polite-negative', 'たべません', '食べません'],
    [taberu, 'polite-past', 'たべました', '食べました'],
    [taberu, 'polite-past-negative', 'たべませんでした', '食べませんでした'],
    [taberu, 'present', 'たべる', '食べる'],
    [taberu, 'negative', 'たべない', '食べない'],
    [taberu, 'past', 'たべた', '食べた'],
    [taberu, 'past-negative', 'たべなかった', '食べなかった'],
    [taberu, 'imperative', 'たべろ', '食べろ'],
    [taberu, 'request', 'たべて', '食べて'],
    [taberu, 'polite-request', 'たべてください', '食べてください'],
    [taberu, 'volitional', 'たべよう', '食べよう'],
    [taberu, 'polite-volitional', 'たべましょう', '食べましょう'],
    [taberu, 'conditional', 'たべれば', '食べれば'],
    [taberu, 'potential', 'たべられる', '食べられる'],
    [taberu, 'passive', 'たべられる', '食べられる'],
    [taberu, 'causative', 'たべさせる', '食べさせる'],
    [taberu, 'potential-negative', 'たべられない', '食べられない'],
    [taberu, 'passive-polite-past', 'たべられました', '食べられました'],
    [taberu, 'causative-past-negative', 'たべさせなかった', '食べさせなかった'],
    // Godan: every ending
    [v('あう', 'godan', '会う'), 'negative', 'あわない', '会わない'],
    [v('あう', 'godan', '会う'), 'volitional', 'あおう', '会おう'],
    [v('あう', 'godan', '会う'), 'base-te', 'あって', '会って'],
    [v('まつ', 'godan', '待つ'), 'negative', 'またない', '待たない'],
    [v('まつ', 'godan', '待つ'), 'polite-present', 'まちます', '待ちます'],
    [v('まつ', 'godan', '待つ'), 'conditional', 'まてば', '待てば'],
    [v('まつ', 'godan', '待つ'), 'volitional', 'まとう', '待とう'],
    [v('まつ', 'godan', '待つ'), 'base-te', 'まって', '待って'],
    [kaeru, 'negative', 'かえらない', '帰らない'],
    [kaeru, 'polite-present', 'かえります', '帰ります'],
    [kaeru, 'past', 'かえった', '帰った'],
    [kaeru, 'imperative', 'かえれ', '帰れ'],
    [v('あそぶ', 'godan', '遊ぶ'), 'base-te', 'あそんで', '遊んで'],
    [v('あそぶ', 'godan', '遊ぶ'), 'past-negative', 'あそばなかった', '遊ばなかった'],
    [v('あそぶ', 'godan', '遊ぶ'), 'passive', 'あそばれる', '遊ばれる'],
    [v('よむ', 'godan', '読む'), 'past', 'よんだ', '読んだ'],
    [v('よむ', 'godan', '読む'), 'potential', 'よめる', '読める'],
    [v('よむ', 'godan', '読む'), 'potential-polite', 'よめます', '読めます'],
    [v('しぬ', 'godan', '死ぬ'), 'base-te', 'しんで', '死んで'],
    [v('しぬ', 'godan', '死ぬ'), 'volitional', 'しのう', '死のう'],
    [v('かく', 'godan', '書く'), 'base-te', 'かいて', '書いて'],
    [v('かく', 'godan', '書く'), 'imperative', 'かけ', '書け'],
    [v('かく', 'godan', '書く'), 'causative-polite', 'かかせます', '書かせます'],
    [v('いそぐ', 'godan', '急ぐ'), 'negative', 'いそがない', '急がない'],
    [v('いそぐ', 'godan', '急ぐ'), 'base-te', 'いそいで', '急いで'],
    [v('いそぐ', 'godan', '急ぐ'), 'past', 'いそいだ', '急いだ'],
    [v('はなす', 'godan', '話す'), 'base-te', 'はなして', '話して'],
    [v('はなす', 'godan', '話す'), 'polite-past', 'はなしました', '話しました'],
    [v('はなす', 'godan', '話す'), 'potential', 'はなせる', '話せる'],
    // Suru (also noun + する)
    [benkyou, 'negative', 'べんきょうしない', '勉強しない'],
    [benkyou, 'polite-present', 'べんきょうします', '勉強します'],
    [benkyou, 'imperative', 'べんきょうしろ', '勉強しろ'],
    [benkyou, 'conditional', 'べんきょうすれば', '勉強すれば'],
    [benkyou, 'volitional', 'べんきょうしよう', '勉強しよう'],
    [benkyou, 'potential', 'べんきょうできる', '勉強できる'],
    [benkyou, 'potential-negative', 'べんきょうできない', '勉強できない'],
    [benkyou, 'passive', 'べんきょうされる', '勉強される'],
    [benkyou, 'causative-polite-past', 'べんきょうさせました', '勉強させました'],
    [v('する', 'suru'), 'negative', 'しない'],
    [v('する', 'suru'), 'potential', 'できる'],
    // Kuru: 来 never changes
    [kuru, 'negative', 'こない', '来ない'],
    [kuru, 'polite-present', 'きます', '来ます'],
    [kuru, 'imperative', 'こい', '来い'],
    [kuru, 'base-te', 'きて', '来て'],
    [kuru, 'volitional', 'こよう', '来よう'],
    [kuru, 'conditional', 'くれば', '来れば'],
    [kuru, 'potential', 'こられる', '来られる'],
    [kuru, 'causative', 'こさせる', '来させる'],
    [kuru, 'passive-past', 'こられた', '来られた'],
    // Iku
    [iku, 'base-te', 'いって', '行って'],
    [iku, 'past', 'いった', '行った'],
    [iku, 'negative', 'いかない', '行かない'],
    [iku, 'potential', 'いける', '行ける'],
    [iku, 'imperative', 'いけ', '行け'],
    [iku, 'polite-request', 'いってください', '行ってください'],
    // Aru: negatives use ない, kana only
    [aru, 'negative', 'ない'],
    [aru, 'past-negative', 'なかった'],
    [aru, 'polite-present', 'あります'],
    [aru, 'polite-negative', 'ありません'],
    [aru, 'past', 'あった'],
    [aru, 'conditional', 'あれば'],
    // Honorifics: base 2 ends in い
    [irassharu, 'polite-present', 'いらっしゃいます'],
    [irassharu, 'imperative', 'いらっしゃい'],
    [irassharu, 'negative', 'いらっしゃらない'],
    [irassharu, 'polite-request', 'いらっしゃってください'],
    [irassharu, 'conditional', 'いらっしゃれば'],
    [kudasaru, 'polite-present', 'くださいます', '下さいます'],
    [kudasaru, 'imperative', 'ください', '下さい'],
    [kudasaru, 'past', 'くださった', '下さった'],
  ]

  it.each(expected.map(([verb, form, kana, kanji]) => [`${verb.kana} / ${form}`, verb, form, kana, kanji] as const))(
    'conjugates %s',
    (_name, verb, form, kana, kanji) => {
      expect(conjugate(verb, form, rules)).toEqual(kanji ? { kana, kanji } : { kana })
    },
  )

  // Forms that don't exist, or are rare or unnatural, for these types (spec: "Forms that don't apply to a verb").
  const notAsked: [Verb, string[]][] = [
    [aru, ['base-1', 'base-5', 'imperative', 'request', 'polite-request', 'volitional', 'polite-volitional', 'potential', 'passive', 'causative', 'potential-negative', 'passive-polite', 'causative-past']],
    [irassharu, ['base-5', 'volitional', 'polite-volitional', 'potential', 'passive', 'causative', 'passive-negative']],
    [kudasaru, ['base-5', 'volitional', 'polite-volitional', 'potential', 'passive', 'causative', 'request', 'polite-request']],
  ]

  it.each(notAsked.map(([verb, forms]) => [verb.kana, verb, forms] as const))('never asks some forms of %s', (_name, verb, forms) => {
    for (const form of forms) expect(conjugate(verb, form, rules), form).toBeNull()
  })

  it('has an answer for every form of a regular verb', () => {
    for (const form of verbForms) {
      expect(conjugate(taberu, form.id, rules), `ichidan / ${form.id}`).not.toBeNull()
      expect(conjugate(kaeru, form.id, rules), `godan / ${form.id}`).not.toBeNull()
    }
  })
})

// grammar-phrases (D33). Course and Grammar sentence sets are separate lists with the same shape.
describe('sentence sets', () => {
  const allSets = [...courseSentenceSets, ...grammarSentenceSets]

  it('gives every set at least one sentence and a positive sentenceCount', () => {
    for (const set of allSets) {
      expect(set.sentences.length, `set "${set.id}" has no sentences`).toBeGreaterThan(0)
      expect(Number.isInteger(set.sentenceCount) && set.sentenceCount >= 1, `set "${set.id}" sentenceCount`).toBe(true)
    }
  })

  it('splits every sentence into 2+ non-empty pieces, with meaning and kana', () => {
    for (const set of allSets) {
      for (const sentence of set.sentences) {
        const name = `set "${set.id}", sentence "${sentence.kanji}"`
        const pieces = sentence.kanji.split('|')
        expect(pieces.length, `${name}: mark the pieces with |`).toBeGreaterThanOrEqual(2)
        expect(pieces.filter((piece) => piece.trim() === ''), `${name}: empty piece (|| or | at an end)`).toEqual([])
        expect(sentence.meaning.es.trim(), `${name}: meaning`).not.toBe('')
        expect(sentence.kana.trim(), `${name}: kana`).not.toBe('')
        expect(sentence.kana.includes('|'), `${name}: kana has no |`).toBe(false)
      }
    }
  })

  it('has unique Spanish sentences inside each set, and no empty fillers', () => {
    for (const set of allSets) {
      expect(duplicates(set.sentences.map((sentence) => sentence.meaning.es)), `set "${set.id}"`).toEqual([])
      expect(set.fillers.filter((filler) => filler.trim() === '' || filler.includes('|')), `set "${set.id}" fillers`).toEqual([])
    }
  })

  it('points every grammar-phrases entry to a Course set, and every topic to a Grammar set', () => {
    const courseIds = new Set(courseSentenceSets.map((set) => set.id))
    const grammarIds = new Set(grammarSentenceSets.map((set) => set.id))
    for (const entry of courseEntries) {
      if (entry.type !== 'grammar-phrases') continue
      expect(courseIds.has(entry.sentenceSetId), `entry "${entry.id}" uses unknown set "${entry.sentenceSetId}"`).toBe(true)
    }
    for (const topic of grammarTopics) {
      if (!topic.sentenceSetId) continue
      expect(grammarIds.has(topic.sentenceSetId), `topic "${topic.id}" uses unknown set "${topic.sentenceSetId}"`).toBe(true)
    }
  })
})

