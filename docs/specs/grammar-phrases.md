# Scope

Describing the behaviour of the grammar-phrases exercise: the user translates a Spanish sentence into Japanese by tapping pieces of the sentence in order, and then compares their result with a suggested translation.

# Background

The exercise practices grammar by building sentences. It is available from two places: as an entry of the Course (new Course entry type `grammar-phrases`, shown as "Formar frases") and from a grammar topic in the Grammar section, through a "Practicar" button at its bottom.

The sentences of each exercise come from sets of sentences. Like vocabulary sets, the Course and the Grammar section have different sets: a Course entry and a grammar topic never share one.

The app doesn't decide if the user's sentence is right. In Japanese, the same sentence can be translated in different ways, so the exercise only shows both sentences for the user to compare.

# Implementation details

## Sets of sentences

- A set is a list of sentences, a list of fillers, and the number of sentences of a session.
- Each sentence has:
  - The Spanish sentence.
  - The Japanese sentence in kanji (kana where there are no kanji), written as one string. The character `|` marks the divisions of the sentence. The pieces between the `|` are the correct pieces. E.g. `わたしは|学生|です`.
  - The Japanese sentence in kana, written as one string, with no divisions.
- The fillers are strings written in kanji or kana, as the author prefers. They are the wrong pieces and don't reference vocabulary or any other content.
- The number of sentences of a session is part of the set, e.g. 10 for a set of 22 sentences.
- The `|` characters only exist to mark the pieces. They are never shown to the user.

## Building a session

- The number of sentences in the session is the one set in the set of sentences.
  - The sentences of a session are picked randomly from the set, in random order, without repeating any.
  - If the number is higher than the sentences available, the session ends when they run out.
- The pieces of each sentence are built when the sentence is shown:
  - The correct pieces are the parts of the Japanese sentence split by the `|` characters.
  - 2 to 4 fillers are added, picked randomly from the fillers of the set. The number is random for each sentence.
  - A filler can't be identical to any correct piece of the sentence, and a filler is only picked once.
  - If there aren't enough fillers for the 2 to 4, fewer are added (or none).
  - All the pieces are shuffled before showing them.
- If a sentence repeats a correct piece (e.g. は twice), both are shown, and the user can use either of them.

## Exercise screen

- At the top of the screen, a back navigation button to leave the exercise, and the progress of the session, like in the other exercises.
- Before checking:
  - At the top, the text "Traduce la frase:".
  - Below it, the sentence in Spanish.
  - Below it, an area with lines (2 or 3) where the chosen pieces are placed. It starts empty.
  - Below the area, the pieces to pick from, shuffled.
  - Below the pieces, a button "Comprobar". It is disabled until the user has placed at least one piece.
- Tapping a piece moves it to the lined area, after the pieces already there. Tapping a piece in the lined area sends it back to the pieces to pick from. The user can build the sentence bit by bit and remove any piece until they check it.
- No drag and drop, and no reordering other than removing and tapping again.
- Pieces are buttons, so they work with touch and keyboard.
- After tapping "Comprobar", the screen changes to:
  - At the top, the text "Compara tu resultado" instead of "Traduce la frase:".
  - Below it, the sentence in Spanish, unchanged.
  - Below it, the text "Esta fue tu respuesta:", and below it the user's sentence: the pieces joined in the order they were placed, with no divisions.
  - Below it, the text "Esta es la frase correcta:", and below it the correct sentence in kanji and, below it, in kana (smaller). The kanji sentence has no `|` characters. Both are always shown, even when they are the same.
  - Below it, a small text: "En japonés, la misma frase puede ser traducida de diferentes formas. Esta corrección es orientativa y puede no coincidir aunque tu frase sea correcta."
  - Below it, a button to continue.
- The continue button reads "Siguiente frase" when there are more sentences, and "Terminar" on the last one.
  - "Siguiente frase" shows the next sentence.
  - "Terminar" ends the session and goes back to where the user came from.
- No need to worry about warnings when navigating back.

## For Course section

- A new Course entry type `grammar-phrases`, shown as "Formar frases", starts the exercise.
- Each entry is configured by the author with the set of sentences to use. The number of sentences of the session comes from the set.
- Finishing the session ("Terminar") marks the Course entry as completed and returns to the Course list.

## For Grammar section

- At the bottom of a grammar topic that has a set of sentences, the existing "Practicar" button starts the exercise. It replaces the disabled button and the text saying the practice will come soon.
- A grammar topic can optionally be linked to one set of sentences, so the topic data needs an optional field for it. A topic with no set doesn't show any button (and no "coming soon" text).
- These sets are different from the Course ones, like vocabulary sets are, but have the same shape.
- Finishing the session ("Terminar") returns to the grammar topic. Grammar topics have no state (D5), so nothing is stored.
