# Scope

Renaming the existing Practice mode (free hand-drawing) to Write mode, and adding a new vocabulary exercise: Match mode, where the user picks the correct translation of a word among four options.

# Background

The app has two vocabulary exercises: Study (flashcards) and Practice (writing by hand). "Practice" is too generic once there are more exercises, so the writing one becomes "Write" and the new multiple-choice exercise is "Match".

Like Study and Write, Match is available from both the Vocabulary section (vocabulary groups) and the Course (entries of a new type). The UI is the same in both cases, only the words and the navigation change.

# Implementation details

## Rename Practice to Write

This happens first, with no change in behaviour. The behaviour stays as described in [vocabulary-write](vocabulary-write.md).

- Every reference to the drawing exercise as "practice" (or similar) is renamed to "write": UI texts, buttons, code identifiers, Course entry type, Course entry ids, feature folder, content, tests and docs. Leave out everything related to grammar practice (e.g. the future `grammar-practice` entry type and its "coming soon" text).
- The buttons "Practice all" and "Practice unlearned" become "Write all" and "Write unlearned". Spanish texts: "Escribir todas" and "Escribir no aprendidas".
- The Course entry type `vocabulary-practice` becomes `vocabulary-write`. Its Spanish label becomes "Escribir vocabulario".
- Course entry ids containing "practice" (e.g. `introduction-practice`) are renamed to use "write" (e.g. `introduction-write`).
- Saved progress and exported backups follow the new ids. No migration: nobody has used the app yet, so old progress and old backups can be discarded.
- The spec file `vocabulary-practice.md` is renamed to `vocabulary-write.md`, and the links to it are updated.
- The glossary, `DECISIONS.md` and `.claude/rules/` are updated accordingly (terms, entry types, button labels, the `practice` feature folder).

## For Vocabulary section

- Each vocabulary group has two buttons to start a Match session, next to the Study and Write buttons:
  - "Match all" (Spanish: "Relacionar todas"): all words in the group are included.
  - "Match unlearned" (Spanish: "Relacionar no aprendidas"): only the words that aren't marked as learned are included, picked when the session starts.
- The questions (words) are randomized when the session starts. Each question's language and options are also fixed at that moment.
- At the top of the screen, a back navigation button to return to the vocabulary group.
- Each question shows one word, in Spanish or Japanese. The language is chosen randomly for each question.
  - If the word is shown in Spanish, show its Spanish meaning.
  - If it's shown in Japanese, show only its kanji if available (no kana below it, to keep the exercise harder), otherwise its kana.
- Below the word, the text "Elige la traducción correcta:".
- Below the text, up to four options stacked vertically. One is the correct translation and up to three are other words (see "Picking the wrong options").
  - If the question is in Spanish, the options are Japanese (kanji if available, otherwise kana).
  - If the question is in Japanese, the options are Spanish meanings.
- The user taps an option to answer. Once answered, the options can't be changed.
- After answering:
  - The correct option is highlighted in green.
  - If the user chose a wrong option, their choice is highlighted in red.
  - Below the options, a result text: "¡Correcto!" or "¡Fallaste!".
  - Below the result text, a button to continue.
- The continue button shows the next word. It uses the same text as the Write mode's button ("Next word", Spanish: "Siguiente palabra").
- On the last word, the continue button becomes "Finish" (Spanish: "Terminar", same as Study and Write) and takes the user back to the vocabulary group.
- No need to worry about warnings when navigating back to the group list.
- Match doesn't change the learned state of any word.

### Picking the wrong options

- The three wrong options are picked randomly from the whole vocabulary group (or the Course entry's word set), even in "Match unlearned". Only the questions are limited to the unlearned words.
- Options must never be ambiguous. A wrong option can't be a word that could also be a correct answer to the question:
  - **Question in Japanese** (options are Spanish meanings): leave out words that share the question word's kanji or kana reading. E.g. for 家, the options can show "casa" or "hogar", but not both. Same for a kana-only question like かみ: it can't show both "papel" (紙) and "dios" (神).
  - **Question in Spanish** (options are Japanese): no two options can share the same kanji or the same kana reading. E.g. for "casa", only one option can be 家, even if "hogar" is in the same set.
- Different words that look the same in Japanese are otherwise fine.
- If the group or word set doesn't have enough words to satisfy these rules, show fewer options: as many as possible, never repeated, and no empty placeholders. If no wrong option is possible, only the correct option shows. The correct option is always unique.

## For Course section

- The behaviour is the same as the Vocabulary section, with a single session (no "unlearned" variant). Only the words (the Course entry's word set) and the navigation change: it returns to the Course page, not to a vocabulary list.
- This Match mode triggers from Course buttons that are of a new type (`vocabulary-match`). Its Spanish label is "Relacionar traducciones".
- The wrong options come from the Course entry's word set.
- Finishing the session (last word) marks the Course entry as completed and returns to the Course list.
