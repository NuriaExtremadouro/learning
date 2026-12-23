# Scope

Explaining the behavior of the Course section.

# Background

The app will have three sections: Grammar, Vocabulary and Course. This defines how the content will be rendered for Course.

# Implementation details

- The UI will show a list of buttons, one per Course entry.
- Each button will show the title of the entry.
- The entries can mix different types of content: `grammar-lesson`, `vocabulary-study` and `vocabulary-write` (later also `vocabulary-match`):
    - Grammar lesson will render a markdown file when clicked. At the bottom of the rendered markdown, a "Complete" button. It marks the entry as completed and redirects back to the Course list. At the top of the rendered markdown, a back button to return to the list.
    - Vocabulary study will do nothing yet, just rendering the button.
    - Vocabulary write will do nothing yet, just rendering the button.
- Each button will have a checkbox next to it to mark the entry as completed or not. Below the checkbox, a small text that reads "Completed"/"Not completed" based on the checkbox state. Default to "Not completed" (unchecked). The checkbox toggles both ways, so the user can mark entries as completed to skip them, or uncheck them to flag weaker lessons. Until step 9, this state lives in memory only.