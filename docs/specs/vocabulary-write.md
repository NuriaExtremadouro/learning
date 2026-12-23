# Scope

Describing the behavior of the Write mode for learning vocabulary (called Practice mode until V2, see [vocabulary-match](vocabulary-match.md)).

# Background

Both the Vocabulary and Course sections require writing vocabulary. The UI must look the same for both cases, only changing the words that will be written. Writing involves free hand-drawing the Japanese kanji/kana, but corrections will be up to the user.

# Implementation details

## For Vocabulary section -> Write all

- When the "Write all" button is pressed at the bottom of a vocabulary group, start the session.
- All words in the vocabulary group are included in the session.
- The words in the group will be randomized for the session.
- At the top of the screen, some sort of navigation button to return to the vocabulary group.
- Below it, show the Spanish meaning. This is the word that the user needs to write in Japanese one character at a time.
- Below the word, a white drawing area to write a single character in it. The drawing area is visually split in four equal parts, like a grid. It's only visual, for drawing reference.
- Below the drawing area, a "Draw next" button, a "Done" button and a "Clear" button.
- Clicking "Draw next" temporarily stores a preview of what the user had in the drawing area. This preview is placed below the buttons. Once the preview is stored, the drawing area is cleared so the user can draw the next character. If they click the "Draw next" again, a second preview is stored below the previous one, the drawing area is cleared again and so on. The idea is to allow the user to draw as many characters as they need to write the word.
- Clicking the "Clear" button empties the drawing area.
- Clicking the "Done" button means the user is done writing the word. If the drawing area still has a drawing, it is kept as the last character. At this point, the Japanese word shows below the Spanish meaning. Below that, a "Next word" button to move to the next word. And below that button, there's no longer a drawing area. Instead, all the characters previously drawn by the user (the stored previews) show, so the user can compare them with the Japanese translation now visible.
- As for the previews stored while the user is still drawing, they should have a button for each preview to allow deleting it. It should be clear which preview will be deleted.
- When reaching the final word, the "Next word" button becomes a "Finish" button that takes the user back to the vocabulary group.
- No need to worry about warnings when clicking "Next word", "Clear", "Done", "Finish" or navigating back to the group list.

## For Vocabulary section -> Write unlearned

- The behaviour will be the same as the Vocabulary section. Only the words used for the randomization change. The ones picked will be those that aren't marked as learned (checkbox unchecked). As of now, since no state is saved, the words will be the same, and that's ok. It's fine if the filtering needs to wait for later.

## For Course section

- The behaviour will be the same as the Vocabulary section. Only the words used for the randomization change. And the navigation (it navigates back to the Course page, not to a vocabulary list).
- This "Write mode" will trigger from Course buttons that are of type `vocabulary-write`.
- Finishing the session (last word) marks the Course entry as completed and returns to the Course list.