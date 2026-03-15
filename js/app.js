/**
 * Not Defteri - Simple Note Taking Application
 * Vanilla JavaScript ES6+
 */

// Storage Constants
const STORAGE_KEY = 'notdefteri_notes';

// State
let notes = [];

// DOM Elements
const elements = {
    notesGrid: document.getElementById('notesGrid'),
    emptyState: document.getElementById('emptyState'),
    addNoteBtn: document.getElementById('addNoteBtn'),
    addFirstNoteBtn: document.getElementById('addFirstNoteBtn'),
    noteModal: document.getElementById('noteModal'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalClose: document.getElementById('modalClose'),
    modalTitle: document.getElementById('modalTitle'),
    noteForm: document.getElementById('noteForm'),
    noteId: document.getElementById('noteId'),
    noteTitle: document.getElementById('noteTitle'),
    noteContent: document.getElementById('noteContent'),
    cancelBtn: document.getElementById('cancelBtn')
};

// Utility Functions
function generateId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Storage Functions
function loadNotes() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        notes = stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error loading notes:', error);
        notes = [];
    }
}

function saveNotes() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
        console.error('Error saving notes:', error);
    }
}

// Modal Functions
function openModal() {
    elements.noteModal.hidden = false;
    elements.noteTitle.focus();
}

function closeModal() {
    elements.noteModal.hidden = true;
    elements.noteForm.reset();
    elements.noteId.value = '';
}

function openEditModal(note) {
    elements.noteId.value = note.id;
    elements.noteTitle.value = note.title;
    elements.noteContent.value = note.content;
    elements.modalTitle.textContent = 'Notu Düzenle';
    openModal(true);
}

function openNewNoteModal() {
    elements.noteId.value = '';
    elements.noteTitle.value = '';
    elements.noteContent.value = '';
    elements.modalTitle.textContent = 'Yeni Not';
    openModal(false);
}

// CRUD Operations
function createNote(title, content) {
    const now = new Date().toISOString();
    const note = {
        id: generateId(),
        title: title.trim() || 'Başlıksız Not',
        content: content.trim(),
        createdAt: now,
        updatedAt: now
    };
    notes.unshift(note);
    saveNotes();
    renderNotes();
}

function updateNote(id, title, content) {
    const index = notes.findIndex(n => n.id === id);
    if (index !== -1) {
        notes[index] = {
            ...notes[index],
            title: title.trim() || 'Başlıksız Not',
            content: content.trim(),
            updatedAt: new Date().toISOString()
        };
        // Move updated note to top
        const [updatedNote] = notes.splice(index, 1);
        notes.unshift(updatedNote);
        saveNotes();
        renderNotes();
    }
}

function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    saveNotes();
    renderNotes();
}

// Render Functions
function renderNotes() {
    if (notes.length === 0) {
        elements.notesGrid.hidden = true;
        elements.emptyState.hidden = false;
        return;
    }

    elements.notesGrid.hidden = false;
    elements.emptyState.hidden = true;

    elements.notesGrid.innerHTML = notes.map(note => `
        <article class="note-card" data-id="${note.id}">
            <h3 class="note-card__title">${escapeHtml(note.title)}</h3>
            <p class="note-card__preview">${escapeHtml(note.content) || 'İçerik yok'}</p>
            <div class="note-card__footer">
                <span class="note-card__date">${formatDate(note.updatedAt)}</span>
                <div class="note-card__actions">
                    <button class="note-card__action note-card__action--edit" 
                            data-action="edit" 
                            data-id="${note.id}"
                            aria-label="Düzenle">✏️</button>
                    <button class="note-card__action note-card__action--delete" 
                            data-action="delete" 
                            data-id="${note.id}"
                            aria-label="Sil">🗑️</button>
                </div>
            </div>
        </article>
    `).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Confirmation Dialog
function showDeleteConfirmation(noteId) {
    const confirmDialog = document.createElement('div');
    confirmDialog.className = 'confirm-dialog';
    confirmDialog.innerHTML = `
        <p class="confirm-dialog__message">Bu notu silmek istediğinizden emin misiniz?</p>
        <div class="confirm-dialog__actions">
            <button class="btn btn--secondary" id="confirmCancel">İptal</button>
            <button class="btn btn--danger" id="confirmDelete">Sil</button>
        </div>
    `;
    document.body.appendChild(confirmDialog);

    document.getElementById('confirmCancel').addEventListener('click', () => {
        confirmDialog.remove();
    });

    document.getElementById('confirmDelete').addEventListener('click', () => {
        deleteNote(noteId);
        confirmDialog.remove();
    });
}

// Event Handlers
function handleNoteSubmit(event) {
    event.preventDefault();
    
    const id = elements.noteId.value;
    const title = elements.noteTitle.value;
    const content = elements.noteContent.value;

    if (id) {
        updateNote(id, title, content);
    } else {
        createNote(title, content);
    }

    closeModal();
}

function handleNoteCardClick(event) {
    const action = event.target.dataset.action;
    const id = event.target.dataset.id;

    if (!id) return;

    if (action === 'edit') {
        const note = notes.find(n => n.id === id);
        if (note) {
            openEditModal(note);
        }
    } else if (action === 'delete') {
        event.stopPropagation();
        showDeleteConfirmation(id);
    } else {
        // Click on card opens edit mode
        const note = notes.find(n => n.id === id);
        if (note) {
            openEditModal(note);
        }
    }
}

// Initialize
function init() {
    loadNotes();
    renderNotes();

    // Event Listeners
    elements.addNoteBtn.addEventListener('click', openNewNoteModal);
    elements.addFirstNoteBtn.addEventListener('click', openNewNoteModal);
    elements.modalClose.addEventListener('click', closeModal);
    elements.modalBackdrop.addEventListener('click', closeModal);
    elements.cancelBtn.addEventListener('click', closeModal);
    elements.noteForm.addEventListener('submit', handleNoteSubmit);
    elements.notesGrid.addEventListener('click', handleNoteCardClick);

    // Keyboard navigation
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !elements.noteModal.hidden) {
            closeModal();
        }
    });
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
