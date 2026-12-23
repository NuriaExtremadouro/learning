# Glossary

One name per concept, used in UI text, code identifiers and specs. Claude reads this before naming things.

All naming decisions below are made. "Agreed terms" is the quick reference and the numbered list is the history. Button names in the specs are English working names; the real UI text is in "Spanish UI labels".

## Agreed terms

| Term | Meaning | Don't call it |
|---|---|---|
| Section | One of the three top-level areas: Grammar, Vocabulary, Course | module, tab |
| Level | JLPT level: N5, N4, N3, N2, N1 | grade |
| Tag | Category label on a word (verb, i-adj, food...). A word can have several | category |
| Vocabulary group | Words sharing a level and a tag (N5 > Verbs). Usually large (tens of words) | list, set |
| Word | One vocabulary item: Spanish meaning, kana, optional kanji, level, tags | entry, term |
| Study mode | Flashcard session (front: meaning, back: Japanese) | learning mode |
| Write mode | Free-hand drawing session (called Practice mode until V2) | practice mode |
| Match mode | Multiple-choice session: pick the translation of a word among up to four options | quiz, test |
| Word state | Learning state of a word (learned/not learned) |  |
| Course entry state | Learning state of a course entry (completed/not completed) |  |
| Grammar topic | One item of the Grammar section: a title and a markdown explanation. A reference, with no state | lesson, rule, article |
| Course entry | One item of the Course list; has a type | part, topic, item |
| Entry type | `grammar-lesson` (renders markdown), `vocabulary-study`, `vocabulary-write`, `vocabulary-match`, `grammar-verbs`, `grammar-phrases` | `grammar-study`, `grammar-practice` |
| Verb | A word of a verb set, with a verb type | |
| Verb type | `ichidan`, `godan`, or the irregular `suru`, `kuru`, `iku`, `aru`, `irassharu`, `kudasaru`. Always written in the content, never guessed | verb group, class |
| Verb set | Small hand-picked list of verbs used by `grammar-verbs` Course entries | verb list |
| Form | Anything a verb can be asked in: a base, a conjugated form or a variant | tense |
| Base | One of the 7 building blocks of a verb: base 1, 2, 3, 4, 5, te, ta | stem |
| Conjugated form | A base plus a suffix (Presente negativo = base 1 + ない) | |
| Variant | A form of a derived verb (Potencial negativo = Potencial, then Presente negativo) | |
| Sentence set | Sentences (plus fillers and a session length) for a `grammar-phrases` exercise. Course and Grammar have separate ones | phrase set |
| Sentence | A Spanish sentence with its Japanese translation in kanji (pieces marked with `|`) and kana | phrase |
| Piece | A tappable part of the Japanese sentence in a `grammar-phrases` exercise | badge, chip |
| Filler | A wrong piece mixed with the correct ones | bad badge, distractor |

## Spanish UI labels (proposed, edit freely)

| Working name (specs) | Spanish text |
|---|---|
| Grammar / Vocabulary / Course | Gramática / Vocabulario / Curso |
| Back | Volver |
| Study | Estudiar |
| Write all | Escribir todas |
| Write unlearned | Escribir no aprendidas |
| Match all | Relacionar todas |
| Match unlearned | Relacionar no aprendidas |
| Match prompt | Elige la traducción correcta: |
| Correct / Wrong (Match result) | ¡Correcto! / ¡Fallaste! |
| Course type: write / match | Escribir vocabulario / Relacionar traducciones |
| Course type: verbs | Conjugar verbos |
| Course type: phrases | Formar frases |
| Practice (grammar topic) | Practicar |
| Phrases prompt / after checking | Traduce la frase: / Compara tu resultado |
| Check (phrases) | Comprobar |
| Your answer / Correct answer (phrases) | Esta fue tu respuesta: / Esta es la frase correcta: |
| Next sentence | Siguiente frase |
| Verbs prompt | Usando kanji o kana, escribe {verb} ({meaning}) en {form}: |
| Check (verbs) | Comprobar |
| Next verb | Siguiente verbo |
| Your answer / Empty answer | Tu respuesta fue: / ¡No respondiste nada! |
| Flip | Girar tarjeta |
| Learned / Needs study (card) | Aprendida / Necesito estudiarla |
| Learned / Not learned (word state) | Aprendida / No aprendida |
| Completed / Not completed (entry state) | Completada / Sin completar |
| Skip | Saltar |
| Next (Course study card, instead of Skip) | Siguiente |
| Finish | Terminar |
| Complete | Completar |
| Next word | Siguiente palabra |
| Draw next | Siguiente carácter |
| Done | Listo |
| Clear | Borrar |
| Delete preview | Eliminar |

## Decision history (all decided)

### 1. State of a vocabulary word and of a Course entry
Seen: "Studied / Not studied" (checkbox text), "Learned" (card button, earlier drafts), "Needs study" and "Needs practice" (card button).
- A. Words: **learned / not learned**. Course entries: **completed / not completed** (fits the existing "Complete" button). "Study" is reserved for the flashcard mode.
- B. Keep "studied / not studied" everywhere.
- Recommendation: A. One state name per thing, and "study" keeps a single meaning.
- **Decision:** A

### 2. Card back buttons
Spec says both "Needs study" and "Needs practice".
- A. "Learned" / "Needs study"
- B. "Learned" / "Needs practice"
- C. "Learned" / "Still learning"
- Recommendation: A, consistent with decision 1.
- **Decision:** A

### 3. Third button in a vocabulary group
Seen: "Practice new" (spec), "Practice unlearned" (earlier draft). "New" can read as "new words I haven't seen".
- A. Practice unlearned  B. Practice new  C. Practice pending
- Recommendation: A, matches the "learned" state name.
- **Decision:** A

### 4. Course entry types
Now: `grammar-study`, `vocabulary-study`, `vocabulary-practice` (and a future grammar practice). "Study" means reading a lesson for grammar but flashcards for vocabulary.
- A. Keep as is.
- B. `grammar-lesson`, `vocabulary-study`, `vocabulary-practice`, later `grammar-practice`.
- Recommendation: B.
- **Decision:** B

### 5. Name of one grammar explanation
Seen: topic, lesson, rule, article, "the grammar".
- A. grammar topic  B. grammar lesson
- Recommendation: A for Grammar section (it is a reference). Course entries that render markdown are "lessons" if B is chosen in decision 4.
- **Decision:** A

### 6. Name of one Course item
Seen: entry, part, topic, item, button.
- Recommendation: **entry**.
- **Decision:** entry

### 7. Words that are really phrases
"Greetings" or sentence-like items may not be single words.
- A. Keep calling everything a "word" (phrases allowed).
- B. Use "item" in code, "word" in UI.
- Recommendation: A.
- **Decision:** A

### 8. Words with no kanji (e.g. こんにちは)
Specs say every word has kanji and kana, and the study card makes the kanji bigger. Many words are written only in kana.
- A. Kanji is optional; show the kana large when there is no kanji, and practice draws the kana.
- B. Kanji is always required (fill in kana again when there is none).
- Recommendation: A. This changes the data shape, so it needs deciding before step 3.
- **Decision:** A

### 9. Language terms
Specs say "user's language", "preference", "default to Spanish". There is no setting in V1.
- Recommendation: one constant language (`es`) now, no preference setting. Specs can drop the repeated "default to Spanish for now" lines.
- **Decision:** One constant language (`es`) for now is fine.

### 10. Language of the UI text
Specs name buttons in English ("Study", "Practice all", "Draw next"). The app is for Spanish speakers.
- A. Those are working names; real UI text is Spanish, in the UI dictionary.
- B. UI text is English for now.
- Recommendation: A. Please provide the Spanish labels, or approve mine.
- **Decision:** A. Pick the Spanish equivalents you prefer.

### 11. Navigation button labels (minor)
Seen: "Next word", "Next", "Draw next", "Skip", "Finish", "Complete", "back".
- Recommendation: Practice uses "Next word" / "Finish"; Study uses "Skip" / "Finish"; Course lessons use "Complete"; "Back" everywhere else.
- **Decision:** Go with your recommendation. As for Spanish texts, same as Decision 10: pick your own.

### 12. Practice mode renamed to Write; new Match mode (V2)
"Practice" was too generic once a second vocabulary exercise existed.
- The drawing session is **Write mode** (`vocabulary-write`, buttons "Write all" / "Write unlearned"). The multiple-choice session is **Match mode** (`vocabulary-match`). "Practice" stays reserved for future grammar exercises (`grammar-practice`).
- **Decision:** rename (spec: `docs/specs/vocabulary-match.md`, D31). Older items above keep the old names as history.

### 13. Verb conjugation terms (V2)
The conjugation exercise needed names for its parts. Japanese doesn't really have tenses.
- **Form** is the umbrella term; **base** (the 7 building blocks), **conjugated form** and **variant** are kinds of form. Form labels are Spanish content ("Presente negativo", "Potencial pasado cortés").
- The entry type is `grammar-verbs`, following the `<area>-<mode>` pattern. `grammar-practice` stays reserved for future grammar-topic exercises.
- **Decision:** as above (spec: `docs/specs/grammar-verbs.md`, D32).

### 14. Sentence-building terms (V2)
- The exercise is `grammar-phrases` ("Formar frases"); its data uses **sentence**: `Sentence`, `SentenceSet`, `sentenceSets.ts`. "Phrases" only names the exercise (entry type, folder `phrases`, route `/grammar/:topicId/phrases`), like "verbs" for `grammar-verbs`.
- The tappable parts are **pieces**; the wrong ones are **fillers** ("badge" clashed with `LevelBadge`).
- `grammar-practice` is retired: this is the grammar-topic exercise it was reserved for. "Practicar" stays as the button label on a grammar topic.
- **Decision:** as above (spec: `docs/specs/grammar-phrases.md`, D33).

