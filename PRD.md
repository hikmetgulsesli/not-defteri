# Product Requirements Document (PRD)

## 1. Project Overview

**Project Name:** Not Defteri (Simple Notebook)

**Project Type:** Web Application (Single Page Application)

**Core Functionality:** A minimalist note-taking application that allows users to create, read, update, and delete notes. Built with vanilla HTML/CSS/JS without any frameworks.

**Target Users:** Anyone who needs a quick, distraction-free way to take notes. Turkish-speaking users as primary audience.

---

## 2. Target Platform

- **Platform:** Web (Desktop & Mobile browsers)
- **Minimum Requirements:** Modern browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)
- **Responsive:** Yes - mobile-first design

---

## 3. Functional Requirements

### 3.1 Core Features

1. **Create Note**
   - User can add a new note with a title and content
   - Notes are saved to localStorage for persistence
   - Timestamp is automatically recorded

2. **View Notes**
   - Display all notes in a list/grid view
   - Show note title, preview (first 100 chars), and creation date
   - Sort by most recently modified

3. **Edit Note**
   - Click on a note to open it in edit mode
   - Modify title and content
   - Auto-save on blur or manual save button

4. **Delete Note**
   - Delete button on each note
   - Confirmation dialog before deletion

5. **Search/Filter (Optional Enhancement)**
   - Search notes by title or content

### 3.2 User Interactions

- **Add Note:** Click "+" button → Opens empty note editor
- **View Note:** Click note card → Expands to show full content
- **Edit Note:** Click edit icon or double-click note → Enter edit mode
- **Delete Note:** Click delete icon → Confirm → Remove
- **Save Note:** Auto-save on input blur or explicit save button

### 3.3 Data Model

```
Note {
  id: string (UUID)
  title: string
  content: string
  createdAt: ISO timestamp
  updatedAt: ISO timestamp
}
```

### 3.4 Storage

- **Storage Type:** localStorage
- **Key:** `notdefteri_notes`
- **Format:** JSON array of Note objects

---

## 4. Technical Requirements

### 4.1 Stack

- **HTML:** Semantic HTML5
- **CSS:** Vanilla CSS (no preprocessors, no frameworks)
- **JavaScript:** Vanilla ES6+ (no frameworks, no libraries)
- **Build:** None (single HTML file or simple file structure)

### 4.2 File Structure

```
not-defteri/
├── index.html        # Main HTML file
├── css/
│   └── style.css     # All styles
├── js/
│   └── app.js        # Application logic
└── README.md         # Basic documentation
```

### 4.3 Browser APIs Used

- `localStorage` - Data persistence
- `URL.createObjectURL` - Potential file export (future)
- `console` - Debugging

### 4.4 No External Dependencies

- No CDN links
- No frameworks
- No libraries

---

## 5. UI/UX Requirements

### 5.1 Layout Structure

**Single Page Layout:**
- Header: App title + Add button
- Main Content: Notes grid/list
- Modal/Overlay: Note editor

### 5.2 Visual Design

**Color Palette:**
- Background: `#f5f5f5` (light gray)
- Card Background: `#ffffff` (white)
- Primary Color: `#4a90d9` (soft blue)
- Text Primary: `#333333` (dark gray)
- Text Secondary: `#666666` (medium gray)
- Accent/Action: `#e74c3c` (red for delete)
- Border: `#e0e0e0`

**Typography:**
- Font Family: System fonts (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`)
- Heading: 24px (app title), 18px (note titles)
- Body: 14px-16px
- Small: 12px (timestamps)

**Spacing:**
- Base unit: 8px
- Card padding: 16px
- Grid gap: 16px
- Container max-width: 800px

### 5.3 Components

1. **Header**
   - Fixed at top
   - Contains: App title (left), Add button (right)
   - Height: ~60px

2. **Note Card**
   - White background with subtle shadow
   - Shows: Title, content preview, date
   - Hover: Slight elevation increase
   - Actions: Edit (pencil icon), Delete (trash icon)

3. **Note Editor Modal**
   - Overlay with semi-transparent background
   - Form: Title input, Content textarea
   - Buttons: Save, Cancel
   - Close on backdrop click or X button

4. **Empty State**
   - Show when no notes exist
   - Icon + "Henüz notunuz yok" message
   - Call-to-action to add first note

### 5.4 Responsive Breakpoints

- **Mobile:** < 640px - Single column, full-width cards
- **Tablet:** 640px - 1024px - 2 column grid
- **Desktop:** > 1024px - 3 column grid (max-width container)

### 5.5 Animations & Transitions

- Card hover: `transform: translateY(-2px)` with 200ms ease
- Modal open: Fade in 200ms
- Button hover: Background color transition 150ms

---

## 6. Non-Functional Requirements

### 6.1 Performance

- Initial load: < 1 second
- Note operations: Instant (no perceptible delay)
- Smooth animations: 60fps

### 6.2 Accessibility

- Keyboard navigation support (Tab, Enter, Escape)
- ARIA labels on interactive elements
- Sufficient color contrast (WCAG AA)
- Focus visible states

### 6.3 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 6.4 Data Safety

- Auto-save prevents data loss
- localStorage has ~5MB limit (sufficient for text notes)
- No sensitive data stored (local-only app)

---

## 7. Out of Scope (v1.0)

- User authentication
- Cloud sync / backup
- Rich text formatting (bold, italic, etc.)
- Image/file attachments
- Tags/categories
- Export to PDF/print
- Multiple notebooks
- Collaborative features
- PWA installation