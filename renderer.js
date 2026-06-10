const foldersList = document.getElementById('foldersList');
const foldersScrollCue = document.getElementById('foldersScrollCue');
const notesList = document.getElementById('notesList');
const searchInput = document.getElementById('searchInput');
const bulkActions = document.getElementById('bulkActions');
const bulkPinButton = document.getElementById('bulkPinButton');
const bulkDeleteButton = document.getElementById('bulkDeleteButton');
const bulkCancelButton = document.getElementById('bulkCancelButton');
const newNoteButton = document.getElementById('newNoteButton');
const addFolderButton = document.getElementById('addFolderButton');
const settingsButton = document.getElementById('settingsButton');
const settingsDialog = document.getElementById('settingsDialog');
const closeSettingsButton = document.getElementById('closeSettingsButton');
const themeToggle = document.getElementById('themeToggle');
const scaleRange = document.getElementById('scaleRange');
const scaleValue = document.getElementById('scaleValue');
const scaleActions = document.getElementById('scaleActions');
const applyScaleButton = document.getElementById('applyScaleButton');
const cancelScaleButton = document.getElementById('cancelScaleButton');
const notesPanel = document.getElementById('notesPanel');
const resizer = document.getElementById('resizer');
const editorPanel = document.getElementById('editorPanel');
const editorEmpty = document.getElementById('editorEmpty');
const closeNoteButton = document.getElementById('closeNoteButton');
const titleInput = document.getElementById('titleInput');
const contentInput = document.getElementById('contentInput');
const fontSelect = document.getElementById('fontSelect');
const folderMenu = document.getElementById('folderMenu');
const noteMenu = document.getElementById('noteMenu');
const noteMenuPinText = document.getElementById('noteMenuPinText');
const editorMenu = document.getElementById('editorMenu');
const formatMenu = document.getElementById('formatMenu');
const renameDialog = document.getElementById('renameDialog');
const renameFolderInput = document.getElementById('renameFolderInput');
const cancelRenameButton = document.getElementById('cancelRenameButton');
const saveRenameButton = document.getElementById('saveRenameButton');
const iconDialog = document.getElementById('iconDialog');
const iconGrid = document.getElementById('iconGrid');
const cancelIconButton = document.getElementById('cancelIconButton');
const linkDialog = document.getElementById('linkDialog');
const linkTextInput = document.getElementById('linkTextInput');
const linkUrlInput = document.getElementById('linkUrlInput');
const cancelLinkButton = document.getElementById('cancelLinkButton');
const saveLinkButton = document.getElementById('saveLinkButton');
const confirmDialog = document.getElementById('confirmDialog');
const confirmTitle = document.getElementById('confirmTitle');
const confirmMessage = document.getElementById('confirmMessage');
const cancelConfirmButton = document.getElementById('cancelConfirmButton');
const confirmActionButton = document.getElementById('confirmActionButton');
const saveToast = document.getElementById('saveToast');
const emptyCreateNoteButton = document.getElementById('emptyCreateNoteButton');
const noteImageInput = document.getElementById('noteImageInput');
const chooseExportDirectoryButton = document.getElementById('chooseExportDirectoryButton');
const exportDirectoryInput = document.getElementById('exportDirectoryInput');
const exportNotesButton = document.getElementById('exportNotesButton');
const exportStatus = document.getElementById('exportStatus');
const exportSqliteButton = document.getElementById('exportSqliteButton');
const importSqliteButton = document.getElementById('importSqliteButton');
const sqliteStatus = document.getElementById('sqliteStatus');
const importNotesButton = document.getElementById('importNotesButton');
const importStatus = document.getElementById('importStatus');
const deletedNotesList = document.getElementById('deletedNotesList');
const deletedNotePreview = document.getElementById('deletedNotePreview');
const clearDeletedNotesButton = document.getElementById('clearDeletedNotesButton');

const FOLDER_ICONS = {
  folder: '<svg viewBox="0 0 24 24"><path d="M3 7.5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  archive: '<svg viewBox="0 0 24 24"><path d="M4 6h16v4H4z"/><path d="M6 10v8h12v-8"/><path d="M10 14h4"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/><path d="M10 19v-5h4v5"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24"><path d="M8 7V5.8A1.8 1.8 0 0 1 9.8 4h4.4A1.8 1.8 0 0 1 16 5.8V7"/><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 12h16"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H20v16H7.5A2.5 2.5 0 0 0 5 21z"/><path d="M5 5.5V21"/><path d="M9 7h7"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 4 2.35 4.75 5.25.76-3.8 3.7.9 5.22L12 15.96l-4.7 2.47.9-5.22-3.8-3.7 5.25-.76z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 19s-7-4.35-7-9.2A3.8 3.8 0 0 1 11.8 7 3.8 3.8 0 0 1 19 9.8C19 14.65 12 19 12 19z"/></svg>',
  tag: '<svg viewBox="0 0 24 24"><path d="M4 5.5V12l7.5 7.5a2 2 0 0 0 2.8 0l5.2-5.2a2 2 0 0 0 0-2.8L12 4H5.5A1.5 1.5 0 0 0 4 5.5z"/><path d="M8 8h.01"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><path d="M5 5.5h14a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2z"/><path d="M8 3v5"/><path d="M16 3v5"/><path d="M3 10h18"/></svg>',
  lightbulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M8 14.5A6 6 0 1 1 16 14.5c-.8.65-1 1.4-1 2.5H9c0-1.1-.2-1.85-1-2.5z"/></svg>',
  code: '<svg viewBox="0 0 24 24"><path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 5-4 14"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><path d="M7 10V8a5 5 0 0 1 10 0v2"/><path d="M6 10h12v9H6z"/></svg>'
};

const FOLDER_ICON_LABELS = {
  folder: 'Папка',
  archive: 'Архив',
  home: 'Дом',
  briefcase: 'Работа',
  book: 'Книга',
  star: 'Важное',
  heart: 'Личное',
  tag: 'Метка',
  calendar: 'Календарь',
  lightbulb: 'Идея',
  code: 'Код',
  lock: 'Закрыто'
};

const state = {
  folders: [],
  notes: [],
  selectedFolderId: 0,
  selectedNoteId: null,
  currentNote: null,
  deletedNotes: [],
  selectedDeletedNoteId: null,
  selectionMode: false,
  selectedNoteIds: new Set(),
  contextFolder: null,
  contextNote: null,
  iconFolder: null,
  renameFolder: null,
  dragFolderId: null,
  dragNoteId: null,
  dragNoteIds: [],
  savedRange: null,
  resizingImage: null,
  confirmResolver: null,
  toastTimer: null,
  dirty: false,
  saveTimer: null,
  searchTimer: null,
  searchQuery: '',
  resizing: false
};

function debounceSave() {
  if (!state.currentNote) {
    return;
  }

  state.dirty = true;
  clearTimeout(state.saveTimer);
  state.saveTimer = setTimeout(saveCurrentNote, 1000);
}

async function saveCurrentNote() {
  clearTimeout(state.saveTimer);
  if (!state.currentNote || !state.dirty) {
    return;
  }

  const saved = await window.notesApi.updateNote({
    id: state.currentNote.id,
    title: titleInput.value,
    content: getEditorContentForSave()
  });

  state.currentNote = saved;
  state.dirty = false;
  await loadNotes();
  showSavedToast();
}

function showSavedToast() {
  clearTimeout(state.toastTimer);
  saveToast.classList.remove('hidden');
  state.toastTimer = setTimeout(() => {
    saveToast.classList.add('hidden');
  }, 1300);
}

function applyTheme() {
  const theme = localStorage.getItem('theme') || 'dark';
  document.documentElement.dataset.theme = theme;
  themeToggle.checked = theme === 'dark';
}

function applyFont() {
  const font = localStorage.getItem('editorFont') || 'system';
  fontSelect.value = font;
  const family = font === 'system' ? '' : font;
  titleInput.style.fontFamily = family;
  contentInput.style.fontFamily = family;
}

function applyScale() {
  const scale = getSavedScale();
  scaleRange.value = String(scale);
  scaleValue.textContent = `${scale}%`;
  scaleActions.classList.add('hidden');
  const ratio = scale / 100;
  document.documentElement.style.setProperty('--app-scale', String(ratio));
  document.documentElement.style.setProperty('--app-scale-width', `${100 / ratio}vw`);
  document.documentElement.style.setProperty('--app-scale-height', `${100 / ratio}vh`);
}

function getSavedScale() {
  return Math.min(Math.max(Number(localStorage.getItem('appScale')) || 100, 50), 200);
}

function updateScalePreview(value) {
  const scale = Math.min(Math.max(Number(value) || 100, 50), 200);
  scaleRange.value = String(scale);
  scaleValue.textContent = `${scale}%`;
  scaleActions.classList.toggle('hidden', scale === getSavedScale());
}

function restorePanelWidth() {
  const width = Number(localStorage.getItem('notesPanelWidth')) || 300;
  notesPanel.style.width = `${Math.min(Math.max(width, 220), 520)}px`;
}

function renderFolders() {
  foldersList.innerHTML = '';

  state.folders.forEach((folder) => {
    const button = document.createElement('button');
    button.className = 'folder-item';
    button.dataset.active = String(folder.id === state.selectedFolderId);
    button.dataset.folderId = String(folder.id);
    button.draggable = folder.id !== 0;
    button.title = folder.name;

    const icon = document.createElement('span');
    icon.className = 'folder-icon';
    renderFolderIcon(icon, folder.icon);

    const name = document.createElement('span');
    name.className = 'folder-name';
    name.textContent = folder.name;

    button.append(icon, name);

    button.addEventListener('click', async () => {
      hideFolderMenu();
      await saveCurrentNote();
      state.selectedFolderId = folder.id;
      state.selectedNoteId = null;
      state.currentNote = null;
      state.selectionMode = false;
      state.selectedNoteIds.clear();
      clearEditor();
      renderFolders();
      await loadNotes();
    });

    button.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      showFolderMenu(folder, event.clientX, event.clientY);
    });

    button.addEventListener('dragstart', (event) => {
      if (folder.id === 0) {
        event.preventDefault();
        return;
      }

      state.dragFolderId = folder.id;
      button.classList.add('is-dragging');
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', String(folder.id));
    });

    button.addEventListener('dragend', () => {
      state.dragFolderId = null;
      button.classList.remove('is-dragging');
      foldersList.querySelectorAll('.folder-item').forEach((item) => item.classList.remove('is-drop-target'));
    });

    button.addEventListener('dragover', (event) => {
      if (state.dragNoteId && folder.id !== 0) {
        event.preventDefault();
        button.classList.add('is-drop-target');
        return;
      }

      if (!state.dragFolderId || folder.id === 0 || state.dragFolderId === folder.id) {
        return;
      }

      event.preventDefault();
      button.classList.add('is-drop-target');
    });

    button.addEventListener('dragleave', () => {
      button.classList.remove('is-drop-target');
    });

    button.addEventListener('drop', async (event) => {
      event.preventDefault();
      button.classList.remove('is-drop-target');
      if (state.dragNoteId) {
        await moveDraggedNoteToFolder(folder.id);
        return;
      }

      const rect = button.getBoundingClientRect();
      const placeAfter = event.clientY > rect.top + rect.height / 2;
      await moveFolderAround(state.dragFolderId, folder.id, placeAfter);
    });

    foldersList.appendChild(button);
  });

  requestAnimationFrame(updateFoldersScrollCue);
}

function updateFoldersScrollCue() {
  const canScroll = foldersList.scrollHeight > foldersList.clientHeight + 1;
  const atBottom = foldersList.scrollTop + foldersList.clientHeight >= foldersList.scrollHeight - 2;
  foldersScrollCue.classList.toggle('hidden', !canScroll || atBottom);
}

function renderFolderIcon(target, icon) {
  target.innerHTML = '';

  if (FOLDER_ICONS[icon]) {
    target.classList.add('is-outline-icon');
    target.innerHTML = FOLDER_ICONS[icon];
    return;
  }

  target.classList.remove('is-outline-icon');

  if (String(icon || '').startsWith('data:image/')) {
    const image = document.createElement('img');
    image.src = icon;
    image.alt = '';
    target.appendChild(image);
    return;
  }

  target.innerHTML = FOLDER_ICONS.folder;
  target.classList.add('is-outline-icon');
}

function renderNotes() {
  notesList.innerHTML = '';
  updateBulkActions();

  if (state.notes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'Заметок нет';
    notesList.appendChild(empty);
    return;
  }

  state.notes.forEach((note) => {
    const item = document.createElement('div');
    item.className = 'note-item';
    item.dataset.active = String(note.id === state.selectedNoteId);
    item.dataset.selected = String(state.selectedNoteIds.has(note.id));
    item.draggable = true;

    const button = document.createElement('button');
    button.className = 'note-open';
    const preview = state.searchQuery ? buildSearchPreview(note, state.searchQuery) : '';
    button.innerHTML = `
      <span class="note-title">${highlightSearchHtml(note.title || 'Без названия', state.searchQuery)}</span>
      ${preview ? `<span class="note-preview">${preview}</span>` : ''}
      <span class="note-meta">${escapeHtml(note.folder_name || '')} · ${formatDate(note.updated_at)}</span>
    `;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-note';
    deleteButton.title = 'Удалить заметку';
    deleteButton.textContent = '🗑';

    const pinButton = document.createElement('button');
    pinButton.className = 'pin-note';
    pinButton.dataset.pinned = String(Boolean(note.pinned));
    pinButton.title = note.pinned ? 'Открепить заметку' : 'Закрепить заметку';
    pinButton.textContent = note.pinned ? '★' : '☆';

    const selectMarker = document.createElement('span');
    selectMarker.className = 'note-select-marker';
    selectMarker.textContent = state.selectedNoteIds.has(note.id) ? '✓' : '';

    button.addEventListener('click', async () => {
      if (state.selectionMode) {
        toggleNoteSelection(note.id);
        return;
      }

      await openNote(note.id);
    });

    item.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      showNoteMenu(note, event.clientX, event.clientY);
    });

    item.addEventListener('dragstart', (event) => {
      if (event.target.closest('.pin-note, .delete-note')) {
        event.preventDefault();
        return;
      }

      const draggedIds = state.selectionMode && state.selectedNoteIds.has(note.id)
        ? [...state.selectedNoteIds]
        : [note.id];
      state.dragNoteId = note.id;
      state.dragNoteIds = draggedIds;
      item.classList.add('is-dragging');
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', draggedIds.join(','));
    });

    item.addEventListener('dragend', () => {
      state.dragNoteId = null;
      state.dragNoteIds = [];
      item.classList.remove('is-dragging');
      foldersList.querySelectorAll('.folder-item').forEach((folder) => folder.classList.remove('is-drop-target'));
    });

    pinButton.addEventListener('click', async (event) => {
      event.stopPropagation();
      await toggleNotePinned(note);
    });

    deleteButton.addEventListener('click', async (event) => {
      event.stopPropagation();
      await deleteNote(note.id);
    });

    item.append(selectMarker, button, pinButton, deleteButton);
    notesList.appendChild(item);
  });
}

function enterSelectionMode(noteId) {
  state.selectionMode = true;
  state.selectedNoteIds.add(Number(noteId));
  updateBulkActions();
  renderNotes();
}

function toggleNoteSelection(noteId) {
  const id = Number(noteId);
  if (state.selectedNoteIds.has(id)) {
    state.selectedNoteIds.delete(id);
  } else {
    state.selectedNoteIds.add(id);
  }

  if (state.selectedNoteIds.size === 0) {
    state.selectionMode = false;
  }

  updateBulkActions();
  renderNotes();
}

function clearNoteSelection() {
  state.selectionMode = false;
  state.selectedNoteIds.clear();
  state.dragNoteIds = [];
  state.dragNoteId = null;
  updateBulkActions();
  renderNotes();
}

function pruneSelectedNotes() {
  const visibleIds = new Set(state.notes.map((note) => note.id));
  [...state.selectedNoteIds].forEach((id) => {
    if (!visibleIds.has(id)) {
      state.selectedNoteIds.delete(id);
    }
  });
  if (state.selectedNoteIds.size === 0) {
    state.selectionMode = false;
  }
}

function updateBulkActions() {
  const count = state.selectedNoteIds.size;
  const active = state.selectionMode && count > 0;
  searchInput.classList.toggle('hidden', active);
  bulkActions.classList.toggle('hidden', !active);
  bulkPinButton.textContent = count > 1 ? `Закрепить ${count}` : 'Закрепить';
  bulkDeleteButton.textContent = count > 1 ? `Удалить ${count}` : 'Удалить';
}

function setEditorContent(content) {
  clearSearchHighlights();
  if (/<[a-z][\s\S]*>/i.test(content)) {
    contentInput.innerHTML = content;
    normalizeEditorLists();
    normalizeEditorImages();
    applySearchHighlights(state.searchQuery);
    return;
  }

  contentInput.innerHTML = escapeHtml(content).replace(/\n/g, '<br>');
  applySearchHighlights(state.searchQuery);
}

async function loadFolders() {
  state.folders = await window.notesApi.listFolders();
  if (!state.folders.some((folder) => folder.id === state.selectedFolderId)) {
    state.selectedFolderId = 0;
  }
  renderFolders();
}

async function loadNotes() {
  const query = searchInput.value.trim();
  state.searchQuery = query;
  state.notes = query
    ? await window.notesApi.searchNotes(query)
    : await window.notesApi.listNotes(state.selectedFolderId);
  pruneSelectedNotes();
  renderNotes();
  if (state.currentNote && document.activeElement === searchInput) {
    applySearchHighlights(query);
  }
}

async function moveFolderAround(draggedId, targetId, placeAfter) {
  const sourceId = Number(draggedId);
  const destinationId = Number(targetId);
  if (!sourceId || sourceId === destinationId || destinationId === 0) {
    return;
  }

  const regularFolders = state.folders.filter((folder) => folder.id !== 0);
  const fromIndex = regularFolders.findIndex((folder) => folder.id === sourceId);
  const toIndex = regularFolders.findIndex((folder) => folder.id === destinationId);
  if (fromIndex === -1 || toIndex === -1) {
    return;
  }

  const reordered = [...regularFolders];
  const [moved] = reordered.splice(fromIndex, 1);
  const nextTargetIndex = reordered.findIndex((folder) => folder.id === destinationId);
  reordered.splice(nextTargetIndex + (placeAfter ? 1 : 0), 0, moved);
  state.folders = [
    ...state.folders.filter((folder) => folder.id === 0),
    ...reordered
  ];
  renderFolders();
  await window.notesApi.updateFolderOrder(reordered.map((folder) => folder.id));
  await loadFolders();
}

async function moveDraggedNoteToFolder(folderId) {
  const noteIds = (state.dragNoteIds.length ? state.dragNoteIds : [state.dragNoteId])
    .map((id) => Number(id))
    .filter((id) => id > 0);
  const targetFolderId = Number(folderId);
  if (!noteIds.length || !targetFolderId) {
    return;
  }

  const sourceNotes = state.notes.filter((note) => noteIds.includes(note.id));
  if (sourceNotes.length && sourceNotes.every((note) => note.folder_id === targetFolderId)) {
    return;
  }

  await saveCurrentNote();
  await window.notesApi.moveNotes({ ids: noteIds, folderId: targetFolderId });
  if (state.currentNote && noteIds.includes(state.currentNote.id)) {
    state.currentNote = await window.notesApi.getNote(state.currentNote.id);
  }

  state.selectedNoteIds.clear();
  state.selectionMode = false;
  state.dragNoteIds = [];
  state.dragNoteId = null;
  await loadNotes();
  showSavedToast();
}

async function openNote(id) {
  await saveCurrentNote();
  hideSettings();
  const note = await window.notesApi.getNote(id);
  if (!note) {
    clearEditor();
    await loadNotes();
    return;
  }

  state.selectedNoteId = note.id;
  state.currentNote = note;
  state.dirty = false;
  enableEditor();
  updateEditorState();
  titleInput.value = note.title || '';
  setEditorContent(note.content || '');
  renderNotes();
  contentInput.focus();
}

function enableEditor() {
  titleInput.disabled = false;
  contentInput.contentEditable = 'true';
  titleInput.readOnly = false;
}

function updateEditorState() {
  const hasNote = Boolean(state.currentNote);
  editorPanel.dataset.empty = String(!hasNote);
  editorEmpty.classList.toggle('hidden', hasNote);
  closeNoteButton.classList.toggle('hidden', !hasNote);
}

function clearEditor() {
  clearTimeout(state.saveTimer);
  state.dirty = false;
  titleInput.value = '';
  contentInput.innerHTML = '';
  titleInput.disabled = true;
  contentInput.contentEditable = 'false';
  titleInput.readOnly = false;
  updateEditorState();
}

async function closeCurrentNote() {
  await saveCurrentNote();
  state.selectedNoteId = null;
  state.currentNote = null;
  clearEditor();
  renderNotes();
}

async function createNote() {
  await saveCurrentNote();
  hideSettings();
  state.selectionMode = false;
  state.selectedNoteIds.clear();
  const note = await window.notesApi.createNote(state.selectedFolderId);
  if (state.selectedFolderId === 0) {
    state.selectedFolderId = note.folder_id;
    renderFolders();
  }
  await loadNotes();
  await openNote(note.id);
}

async function deleteNote(id) {
  const confirmed = await askConfirm({
    title: 'Удалить заметку',
    message: 'Заметка будет перемещена в недавно удалённые.',
    confirmText: 'Удалить'
  });
  if (!confirmed) {
    return;
  }

  await window.notesApi.deleteNote(id);
  if (state.selectedNoteId === id) {
    state.selectedNoteId = null;
    state.currentNote = null;
    clearEditor();
  }
  await loadNotes();
  if (!settingsDialog.classList.contains('hidden')) {
    await loadDeletedNotes();
  }
}

async function toggleNotePinned(note) {
  await saveCurrentNote();
  const updated = await window.notesApi.setNotePinned({
    id: note.id,
    folderId: searchInput.value.trim() ? 0 : state.selectedFolderId,
    pinned: !note.pinned
  });

  if (state.currentNote && state.currentNote.id === updated.id) {
    state.currentNote = updated;
  }

  await loadNotes();
}

async function pinSelectedNotes() {
  const ids = [...state.selectedNoteIds];
  if (!ids.length) {
    return;
  }

  await saveCurrentNote();
  await window.notesApi.setNotesPinned({
    ids,
    folderId: searchInput.value.trim() ? 0 : state.selectedFolderId,
    pinned: true
  });
  clearNoteSelection();
  await loadNotes();
  showSavedToast();
}

async function deleteSelectedNotes() {
  const ids = [...state.selectedNoteIds];
  if (!ids.length) {
    return;
  }

  const confirmed = await askConfirm({
    title: 'Удалить заметки',
    message: `Будет перемещено в недавно удалённые: ${ids.length}.`,
    confirmText: 'Удалить'
  });
  if (!confirmed) {
    return;
  }

  await window.notesApi.deleteNotes(ids);
  if (state.selectedNoteId && ids.includes(state.selectedNoteId)) {
    state.selectedNoteId = null;
    state.currentNote = null;
    clearEditor();
  }

  state.selectedNoteIds.clear();
  state.selectionMode = false;
  await loadNotes();
  if (!settingsDialog.classList.contains('hidden')) {
    await loadDeletedNotes();
  }
}

async function duplicateContextNote() {
  const note = state.contextNote;
  if (!note) {
    return;
  }

  await saveCurrentNote();
  const duplicated = await window.notesApi.duplicateNote(note.id);
  await loadNotes();
  await openNote(duplicated.id);
  showSavedToast();
}

async function createFolder() {
  await saveCurrentNote();

  const names = new Set(state.folders.map((folder) => folder.name));
  let name = 'Новая папка';
  let index = 2;

  while (names.has(name)) {
    name = `Новая папка ${index}`;
    index += 1;
  }

  try {
    const folder = await window.notesApi.createFolder({ name, icon: 'folder' });
    state.selectedFolderId = folder.id;
    state.selectedNoteId = null;
    state.currentNote = null;
    clearEditor();
    searchInput.value = '';
    await loadFolders();
    await loadNotes();
  } catch (error) {
    alert(error.message);
  }
}

function showFolderMenu(folder, x, y) {
  hideSettings();
  hideNoteMenu();
  state.contextFolder = folder;

  const disabled = folder.id === 0;
  folderMenu.querySelectorAll('button').forEach((button) => {
    button.disabled = disabled;
  });

  folderMenu.style.left = `${Math.min(x, window.innerWidth - 190)}px`;
  folderMenu.style.top = `${Math.min(y, window.innerHeight - 130)}px`;
  folderMenu.classList.remove('hidden');
}

function hideFolderMenu() {
  folderMenu.classList.add('hidden');
  state.contextFolder = null;
}

function showNoteMenu(note, x, y) {
  hideSettings();
  hideFolderMenu();
  hideEditorMenu();
  state.contextNote = note;
  noteMenuPinText.textContent = note.pinned ? 'Открепить' : 'Закрепить';
  noteMenu.style.left = `${Math.min(x, window.innerWidth - 190)}px`;
  noteMenu.style.top = `${Math.min(y, window.innerHeight - 130)}px`;
  noteMenu.classList.remove('hidden');
}

function hideNoteMenu() {
  noteMenu.classList.add('hidden');
  state.contextNote = null;
}

function showEditorMenu(x, y) {
  if (!state.currentNote || contentInput.contentEditable !== 'true') {
    return;
  }

  hideFolderMenu();
  hideNoteMenu();
  hideSettings();
  hideFormatMenu();
  const left = Math.min(x, window.innerWidth - 260);
  const top = Math.min(y, window.innerHeight - 360);
  editorMenu.style.left = `${left}px`;
  editorMenu.style.top = `${top}px`;
  editorMenu.classList.remove('hidden');
}

function hideEditorMenu() {
  editorMenu.classList.add('hidden');
  hideFormatMenu();
}

function showFormatMenu() {
  const rect = editorMenu.getBoundingClientRect();
  const width = 238;
  const left = rect.right + width > window.innerWidth ? rect.left - width + 1 : rect.right - 1;
  const top = Math.min(rect.top, window.innerHeight - 360);
  formatMenu.style.left = `${left}px`;
  formatMenu.style.top = `${top}px`;
  formatMenu.classList.remove('hidden');
}

function hideFormatMenu() {
  formatMenu.classList.add('hidden');
}

function hideSettings() {
  settingsDialog.classList.add('hidden');
}

function showSettings() {
  saveCurrentNote();
  hideFolderMenu();
  hideNoteMenu();
  hideEditorMenu();
  sqliteStatus.textContent = '';
  exportStatus.textContent = '';
  importStatus.textContent = '';
  exportDirectoryInput.value = localStorage.getItem('exportDirectory') || '';
  settingsDialog.classList.remove('hidden');
  loadDeletedNotes();
}

async function renameContextFolder() {
  const folder = state.contextFolder;
  if (!folder || folder.id === 0) {
    return;
  }

  state.renameFolder = folder;
  renameFolderInput.value = folder.name;
  renameDialog.classList.remove('hidden');
  renameFolderInput.focus();
  renameFolderInput.select();
}

async function saveRenamedFolder() {
  const folder = state.renameFolder;
  if (!folder || folder.id === 0) {
    closeRenameDialog();
    return;
  }

  const name = renameFolderInput.value;
  if (!name || !name.trim()) {
    return;
  }

  try {
    await window.notesApi.renameFolder({ id: folder.id, name, icon: folder.icon || 'folder' });
    closeRenameDialog();
    await loadFolders();
    await loadNotes();
  } catch (error) {
    alert(error.message);
  }
}

function closeRenameDialog() {
  renameDialog.classList.add('hidden');
  state.renameFolder = null;
}

function openIconDialog() {
  const folder = state.contextFolder;
  if (!folder || folder.id === 0) {
    return;
  }

  state.iconFolder = folder;
  folderMenu.classList.add('hidden');
  renderIconGrid(folder.icon);
  iconDialog.classList.remove('hidden');
}

function closeIconDialog() {
  iconDialog.classList.add('hidden');
  state.iconFolder = null;
}

function openLinkDialog() {
  saveEditorSelection();
  const text = getSelectedText();
  linkTextInput.value = text;
  linkUrlInput.value = '';
  linkDialog.classList.remove('hidden');
  linkUrlInput.focus();
}

function closeLinkDialog() {
  linkDialog.classList.add('hidden');
  state.savedRange = null;
}

function askConfirm({ title, message, confirmText = 'Подтвердить' }) {
  confirmTitle.textContent = title;
  confirmMessage.textContent = message;
  confirmActionButton.textContent = confirmText;
  confirmDialog.classList.remove('hidden');
  confirmActionButton.focus();

  return new Promise((resolve) => {
    state.confirmResolver = resolve;
  });
}

function closeConfirmDialog(result) {
  confirmDialog.classList.add('hidden');
  if (state.confirmResolver) {
    state.confirmResolver(result);
    state.confirmResolver = null;
  }
}

function renderIconGrid(selectedIcon) {
  iconGrid.innerHTML = '';

  Object.entries(FOLDER_ICONS).forEach(([key, svg]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'icon-choice';
    button.dataset.icon = key;
    button.dataset.active = String(key === selectedIcon);
    button.title = FOLDER_ICON_LABELS[key] || key;
    button.innerHTML = `${svg}<span>${FOLDER_ICON_LABELS[key] || key}</span>`;
    button.addEventListener('click', async () => {
      await updateContextFolderIcon(key);
    });
    iconGrid.appendChild(button);
  });
}

async function updateContextFolderIcon(icon) {
  const folder = state.iconFolder;
  if (!folder || folder.id === 0 || !FOLDER_ICONS[icon]) {
    return;
  }

  try {
    await window.notesApi.renameFolder({ id: folder.id, name: folder.name, icon });
    closeIconDialog();
    await loadFolders();
  } catch (error) {
    alert(error.message);
  }
}

async function deleteContextFolder() {
  const folder = state.contextFolder;
  if (!folder || folder.id === 0) {
    return;
  }

  const confirmed = await askConfirm({
    title: 'Удалить папку',
    message: `Папка "${folder.name}" и все заметки внутри будут удалены.`,
    confirmText: 'Удалить'
  });
  if (!confirmed) {
    return;
  }

  try {
    await window.notesApi.deleteFolder(folder.id);
    if (state.selectedFolderId === folder.id) {
      state.selectedFolderId = 0;
      state.selectedNoteId = null;
      state.currentNote = null;
      clearEditor();
    }
    await loadFolders();
    await loadNotes();
  } catch (error) {
    alert(error.message);
  }
}

function setupResize() {
  resizer.addEventListener('mousedown', (event) => {
    event.preventDefault();
    state.resizing = true;
    document.body.classList.add('is-resizing');
  });

  window.addEventListener('mousemove', (event) => {
    if (!state.resizing) {
      return;
    }

    const leftWidth = document.querySelector('.folders-panel').getBoundingClientRect().width;
    const nextWidth = Math.min(Math.max(event.clientX - leftWidth, 220), 560);
    notesPanel.style.width = `${nextWidth}px`;
    localStorage.setItem('notesPanelWidth', String(nextWidth));
  });

  window.addEventListener('mouseup', stopResize);
  window.addEventListener('mouseup', stopImageResize);
  window.addEventListener('blur', stopResize);
  window.addEventListener('blur', stopImageResize);
  window.addEventListener('mousemove', resizeSelectedImage);
  document.addEventListener('mouseleave', stopResize);
  document.addEventListener('mouseleave', stopImageResize);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      stopResize();
      hideFolderMenu();
      hideNoteMenu();
      hideEditorMenu();
      closeIconDialog();
      closeLinkDialog();
      hideSettings();
      closeConfirmDialog(false);
      if (state.selectionMode) {
        clearNoteSelection();
      }
    }
  });
}

function stopResize() {
  state.resizing = false;
  document.body.classList.remove('is-resizing');
}

function formatDate(value) {
  if (!value) {
    return '';
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getSearchTokens(query) {
  return String(query || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
}

function highlightSearchHtml(text, query) {
  const value = String(text || '');
  const tokens = getSearchTokens(query);
  if (!tokens.length) {
    return escapeHtml(value);
  }

  const pattern = new RegExp(tokens.map(escapeRegExp).join('|'), 'gi');
  let result = '';
  let lastIndex = 0;
  value.replace(pattern, (match, offset) => {
    result += escapeHtml(value.slice(lastIndex, offset));
    result += `<mark class="search-match">${escapeHtml(match)}</mark>`;
    lastIndex = offset + match.length;
    return match;
  });
  result += escapeHtml(value.slice(lastIndex));
  return result;
}

function stripHtmlToText(html) {
  const container = document.createElement('div');
  container.innerHTML = html || '';
  return (container.textContent || '').replace(/\s+/g, ' ').trim();
}

function stripHtmlToLines(html) {
  const container = document.createElement('div');
  container.innerHTML = html || '';
  const lines = [];
  let current = '';
  const blockTags = new Set(['DIV', 'P', 'LI', 'UL', 'OL', 'PRE', 'BLOCKQUOTE', 'H1', 'H2', 'H3']);

  function pushLine() {
    const value = current.replace(/\s+/g, ' ').trim();
    if (value) {
      lines.push(value);
    }
    current = '';
  }

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      current += node.textContent || '';
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') {
      pushLine();
      return;
    }

    node.childNodes.forEach(walk);

    if (node.nodeType === Node.ELEMENT_NODE && blockTags.has(node.tagName)) {
      pushLine();
    }
  }

  walk(container);
  pushLine();
  return lines;
}

function findSearchMatch(text, tokens) {
  const lower = String(text || '').toLowerCase();
  for (const token of tokens) {
    const index = lower.indexOf(token.toLowerCase());
    if (index !== -1) {
      return { token, index };
    }
  }

  return null;
}

function trimPreviewAroundMatch(text, match) {
  const value = String(text || '').replace(/\s+/g, ' ').trim();
  if (!match) {
    return value.slice(0, 92);
  }

  const tokenIndex = value.toLowerCase().indexOf(match.token.toLowerCase());
  const index = tokenIndex === -1 ? match.index : tokenIndex;
  const start = Math.max(0, index - 8);
  const end = Math.min(value.length, index + match.token.length + 72);
  return `${start > 0 ? '…' : ''}${value.slice(start, end)}${end < value.length ? '…' : ''}`;
}

function highlightFtsSnippet(snippet, query) {
  if (!snippet) {
    return '';
  }

  const startMarker = '\uE000';
  const endMarker = '\uE001';
  const container = document.createElement('div');
  container.innerHTML = String(snippet)
    .replaceAll('[[[', startMarker)
    .replaceAll(']]]', endMarker);
  const markedText = (container.textContent || '').replace(/\s+/g, ' ').trim();
  const cleanText = markedText.replaceAll(startMarker, '').replaceAll(endMarker, '');
  const markerIndex = markedText.indexOf(startMarker);
  const markerEndIndex = markedText.indexOf(endMarker);
  if (markerIndex !== -1 && markerEndIndex !== -1) {
    const index = markedText.slice(0, markerIndex).replaceAll(startMarker, '').replaceAll(endMarker, '').length;
    const endIndex = markedText.slice(0, markerEndIndex).replaceAll(startMarker, '').replaceAll(endMarker, '').length;
    const token = cleanText.slice(index, endIndex);
    return highlightSearchHtml(trimPreviewAroundMatch(cleanText, { token, index }), query);
  }

  return highlightSearchHtml(cleanText, query);
}

function buildSearchPreview(note, query) {
  const tokens = getSearchTokens(query);
  if (!tokens.length) {
    return '';
  }

  const lines = stripHtmlToLines(note.content || '');
  const title = note.title || '';
  const titleMatch = findSearchMatch(title, tokens);
  const contentLine = lines.find((line) => findSearchMatch(line, tokens));

  if (contentLine) {
    const match = findSearchMatch(contentLine, tokens);
    return highlightSearchHtml(trimPreviewAroundMatch(contentLine, match), query);
  }

  if (titleMatch) {
    return highlightSearchHtml(trimPreviewAroundMatch(title, titleMatch), query);
  }

  return highlightFtsSnippet(note.search_snippet, query);
}

function getEditorContentForSave() {
  const clone = contentInput.cloneNode(true);
  clearSearchHighlights(clone);
  syncChecklistAttributes(clone);
  return clone.innerHTML;
}

function syncChecklistAttributes(root = contentInput) {
  root.querySelectorAll('.check-list input[type="checkbox"]').forEach((checkbox) => {
    if (checkbox.checked) {
      checkbox.setAttribute('checked', '');
    } else {
      checkbox.removeAttribute('checked');
    }
  });
}

function clearSearchHighlights(root = contentInput) {
  root.querySelectorAll('mark.search-hit').forEach((mark) => {
    mark.replaceWith(document.createTextNode(mark.textContent || ''));
  });
  root.normalize();
}

function applySearchHighlights(query) {
  clearSearchHighlights();
  const tokens = getSearchTokens(query);
  if (!tokens.length || !contentInput.textContent) {
    return;
  }

  const pattern = new RegExp(tokens.map(escapeRegExp).join('|'), 'gi');
  const walker = document.createTreeWalker(contentInput, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest('mark.search-hit, .note-media, .media-delete-button, .image-resize-handle')) {
        return NodeFilter.FILTER_REJECT;
      }

      pattern.lastIndex = 0;
      return pattern.test(node.textContent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  nodes.forEach((node) => {
    pattern.lastIndex = 0;
    const fragment = document.createDocumentFragment();
    const text = node.textContent || '';
    let lastIndex = 0;
    text.replace(pattern, (match, offset) => {
      fragment.appendChild(document.createTextNode(text.slice(lastIndex, offset)));
      const mark = document.createElement('mark');
      mark.className = 'search-hit';
      mark.textContent = match;
      fragment.appendChild(mark);
      lastIndex = offset + match.length;
      return match;
    });
    fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
    node.replaceWith(fragment);
  });
}

function applyEditorFormat(format) {
  if (!state.currentNote || contentInput.contentEditable !== 'true') {
    return;
  }

  contentInput.focus();

  if (format === 'bold') {
    document.execCommand('bold');
  }

  if (format === 'italic') {
    document.execCommand('italic');
  }

  if (format === 'underline') {
    document.execCommand('underline');
  }

  if (format === 'strike') {
    document.execCommand('strikeThrough');
  }

  if (format === 'quote') {
    wrapSelection('span', 'inline-quote');
  }

  if (format === 'mono') {
    wrapSelection('code');
  }

  if (format === 'spoiler') {
    wrapSelection('span', 'spoiler');
  }

  if (format === 'link') {
    openLinkDialog();
  }

  if (format === 'image') {
    openImagePicker();
  }

  if (format === 'clear') {
    clearSelectedFormatting();
  }

  if (format === 'bullet') {
    document.execCommand('insertUnorderedList');
  }

  if (format === 'number-dot') {
    document.execCommand('insertOrderedList');
    setCurrentListClass('number-dot');
  }

  if (format === 'number-paren') {
    document.execCommand('insertOrderedList');
    setCurrentListClass('number-paren');
  }

  if (format === 'checklist') {
    insertChecklist();
  }

  if (format === 'code-block') {
    insertCodeBlock();
  }

  normalizeEditorLists();
  debounceSave();
}

function clearSelectedFormatting() {
  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) {
    return;
  }

  const range = selection.getRangeAt(0);
  if (!contentInput.contains(range.commonAncestorContainer)) {
    return;
  }

  const fragment = range.cloneContents();
  const plainText = fragmentToPlainText(fragment).replace(/\u00a0/g, ' ');
  const replacement = textToFragment(plainText);

  range.deleteContents();
  range.insertNode(replacement);

  selection.removeAllRanges();
  const nextRange = document.createRange();
  nextRange.setStart(range.startContainer, range.startOffset);
  nextRange.collapse(true);
  selection.addRange(nextRange);
}

function fragmentToPlainText(root) {
  const blocks = new Set(['DIV', 'P', 'LI', 'UL', 'OL', 'PRE', 'BLOCKQUOTE']);

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent || '';
    }

    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
      return '';
    }

    if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') {
      return '\n';
    }

    let text = '';
    node.childNodes.forEach((child, index) => {
      const chunk = walk(child);
      text += chunk;

      if (child.nodeType === Node.ELEMENT_NODE && blocks.has(child.tagName) && index < node.childNodes.length - 1) {
        if (!text.endsWith('\n')) {
          text += '\n';
        }
      }
    });

    if (node.nodeType === Node.ELEMENT_NODE && blocks.has(node.tagName) && !text.endsWith('\n')) {
      text += '\n';
    }

    return text;
  }

  return walk(root).replace(/\n{3,}/g, '\n\n').replace(/\s+\n/g, '\n').trimEnd();
}

function textToFragment(text) {
  const fragment = document.createDocumentFragment();
  const lines = text.split('\n');

  lines.forEach((line, index) => {
    fragment.appendChild(document.createTextNode(line));
    if (index < lines.length - 1) {
      fragment.appendChild(document.createElement('br'));
    }
  });

  return fragment;
}

async function runEditorCommand(command) {
  if (command === 'select-all' && selectActiveCodeBlock()) {
    return;
  }

  contentInput.focus();

  if (command === 'undo') {
    document.execCommand('undo');
  }

  if (command === 'redo') {
    document.execCommand('redo');
  }

  if (command === 'cut') {
    document.execCommand('cut');
  }

  if (command === 'copy') {
    document.execCommand('copy');
  }

  if (command === 'paste') {
    const image = await readImageFromClipboard();
    if (image) {
      insertImage(image);
      return;
    }

    const text = await navigator.clipboard.readText().catch(() => '');
    if (text) {
      document.execCommand('insertText', false, text);
    }
  }

  if (command === 'delete') {
    document.execCommand('delete');
  }

  if (command === 'select-all') {
    selectNodeContents(contentInput);
  }

  if (command !== 'copy') {
    debounceSave();
  }
}

function selectActiveCodeBlock() {
  const code = getActiveCodeElement();
  if (!code) {
    return false;
  }

  selectNodeContents(code);
  return true;
}

function getActiveCodeElement() {
  const active = document.activeElement;
  if (active && active.closest) {
    const activeCode = active.closest('.note-code-block pre code');
    if (activeCode && contentInput.contains(activeCode)) {
      return activeCode;
    }
  }

  const selection = window.getSelection();
  if (!selection.rangeCount) {
    return null;
  }

  let node = selection.anchorNode;
  if (node && node.nodeType === Node.TEXT_NODE) {
    node = node.parentElement;
  }

  const selectedCode = node && node.closest ? node.closest('.note-code-block pre code') : null;
  return selectedCode && contentInput.contains(selectedCode) ? selectedCode : null;
}

function selectNodeContents(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function wrapSelection(tagName, className = '') {
  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) {
    return;
  }

  const range = selection.getRangeAt(0);
  if (!contentInput.contains(range.commonAncestorContainer)) {
    return;
  }

  const wrapper = document.createElement(tagName);
  if (className) {
    wrapper.className = className;
  }

  wrapper.appendChild(range.extractContents());
  range.insertNode(wrapper);
  selection.removeAllRanges();
  const nextRange = document.createRange();
  nextRange.selectNodeContents(wrapper);
  selection.addRange(nextRange);
}

function saveEditorSelection() {
  const selection = window.getSelection();
  if (!selection.rangeCount) {
    state.savedRange = null;
    return;
  }

  const range = selection.getRangeAt(0);
  state.savedRange = contentInput.contains(range.commonAncestorContainer) ? range.cloneRange() : null;
}

function restoreEditorSelection() {
  if (!state.savedRange) {
    return false;
  }

  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(state.savedRange);
  contentInput.focus();
  return true;
}

function getSelectedText() {
  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) {
    return '';
  }

  const range = selection.getRangeAt(0);
  if (!contentInput.contains(range.commonAncestorContainer)) {
    return '';
  }

  return selection.toString();
}

function saveLinkFromDialog() {
  const text = linkTextInput.value.trim();
  const url = linkUrlInput.value.trim();
  if (!url) {
    linkUrlInput.focus();
    return;
  }

  const href = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  restoreEditorSelection();

  if (text) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = text;
    link.target = '_blank';
    link.rel = 'noreferrer';

    const selection = window.getSelection();
    if (selection.rangeCount && !selection.isCollapsed) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(link);
      const nextRange = document.createRange();
      nextRange.setStartAfter(link);
      nextRange.collapse(true);
      selection.removeAllRanges();
      selection.addRange(nextRange);
    } else {
      document.execCommand('insertHTML', false, link.outerHTML);
    }
  } else {
    document.execCommand('createLink', false, href);
  }

  closeLinkDialog();
  debounceSave();
}

function openImagePicker() {
  saveEditorSelection();
  noteImageInput.value = '';
  noteImageInput.click();
}

async function insertImageFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    return;
  }

  const dataUrl = await readFileAsDataUrl(file);
  insertImage(dataUrl);
}

function insertImage(src) {
  restoreEditorSelection();
  contentInput.focus();

  const wrapper = createMediaBlock('image', { src });
  const selection = window.getSelection();
  if (selection.rangeCount) {
    const range = selection.getRangeAt(0);
    range.deleteContents();
    range.insertNode(wrapper);
    const after = document.createElement('div');
    after.appendChild(document.createElement('br'));
    wrapper.after(after);
    setCaretAtStart(after);
  } else {
    contentInput.appendChild(wrapper);
  }

  debounceSave();
}

function createMediaBlock(type, options = {}) {
  const wrapper = document.createElement('span');
  wrapper.className = `note-media ${type === 'image' ? 'note-image' : 'note-code-block'}`;
  wrapper.dataset.mediaType = type;
  wrapper.contentEditable = 'false';
  if (options.width) {
    wrapper.style.width = options.width;
  }

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'media-delete-button';
  deleteButton.title = 'Удалить блок';
  deleteButton.textContent = '×';

  if (type === 'image') {
    const image = document.createElement('img');
    image.src = options.src;
    image.alt = '';
    image.draggable = false;
    wrapper.appendChild(image);
  }

  if (type === 'code') {
    const pre = document.createElement('pre');
    const code = document.createElement('code');
    code.textContent = options.code || 'code';
    code.contentEditable = 'plaintext-only';
    code.spellcheck = false;
    pre.appendChild(code);
    wrapper.appendChild(pre);
  }

  const handle = document.createElement('span');
  handle.className = 'image-resize-handle';

  wrapper.append(deleteButton, handle);
  return wrapper;
}

function normalizeEditorImages() {
  contentInput.querySelectorAll('.note-media').forEach((wrapper) => {
    wrapper.contentEditable = 'false';
    const image = wrapper.querySelector('img');
    if (image) {
      image.draggable = false;
    }

    if (!wrapper.querySelector('.media-delete-button')) {
      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'media-delete-button';
      deleteButton.title = 'Удалить блок';
      deleteButton.textContent = '×';
      wrapper.insertBefore(deleteButton, wrapper.firstChild);
    }

    if (!wrapper.querySelector('.image-resize-handle')) {
      const handle = document.createElement('span');
      handle.className = 'image-resize-handle';
      wrapper.appendChild(handle);
    }

    const code = wrapper.querySelector('pre code');
    if (code) {
      code.contentEditable = 'plaintext-only';
      code.spellcheck = false;
    }
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function readImageFromClipboard() {
  if (!navigator.clipboard?.read) {
    return '';
  }

  try {
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const type = item.types.find((value) => value.startsWith('image/'));
      if (type) {
        const blob = await item.getType(type);
        return await readFileAsDataUrl(blob);
      }
    }
  } catch {
    return '';
  }

  return '';
}

function setCurrentListClass(className) {
  const selection = window.getSelection();
  if (!selection.rangeCount) {
    return;
  }

  let node = selection.anchorNode;
  if (node && node.nodeType === Node.TEXT_NODE) {
    node = node.parentElement;
  }

  const list = node ? node.closest('ol') : null;
  if (!list || !contentInput.contains(list)) {
    return;
  }

  list.classList.remove('number-dot', 'number-paren');
  list.classList.add(className);
}

function normalizeEditorLists() {
  contentInput.querySelectorAll('ol:not(.number-paren)').forEach((list) => {
    list.classList.add('number-dot');
  });
}

function insertChecklist() {
  const selected = getSelectedText();
  const lines = selected ? selected.split(/\r?\n/).filter((line) => line.trim()) : [''];
  const list = document.createElement('ul');
  list.className = 'check-list';

  lines.forEach((line) => {
    const item = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const label = document.createElement('span');
    label.textContent = line.trim() || 'Новый пункт';
    item.append(checkbox, label);
    list.appendChild(item);
  });

  insertNodeAtSelection(list);
}

function insertCodeBlock() {
  const selected = getSelectedText();
  const block = createMediaBlock('code', { code: selected || 'code' });
  insertNodeAtSelection(block);
}

function insertNodeAtSelection(node) {
  contentInput.focus();
  const selection = window.getSelection();
  if (selection.rangeCount) {
    const range = selection.getRangeAt(0);
    if (contentInput.contains(range.commonAncestorContainer)) {
      range.deleteContents();
      range.insertNode(node);
      const after = document.createElement('div');
      after.appendChild(document.createElement('br'));
      node.after(after);
      setCaretAtStart(after);
      return;
    }
  }

  contentInput.appendChild(node);
}

function handleListBackspace() {
  const selection = window.getSelection();
  if (!selection.rangeCount || !selection.isCollapsed) {
    return false;
  }

  let node = selection.anchorNode;
  if (node && node.nodeType === Node.TEXT_NODE) {
    node = node.parentElement;
  }

  const item = node ? node.closest('li') : null;
  if (!item || !contentInput.contains(item) || !isCaretAtStartOfListItem(item)) {
    return false;
  }

  unwrapListItem(item);
  debounceSave();
  return true;
}

function isCaretAtStartOfListItem(item) {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(item);
  range.setEnd(selection.anchorNode, selection.anchorOffset);
  return range.toString().length === 0;
}

function unwrapListItem(item) {
  const list = item.parentElement;
  const parent = list.parentNode;
  const block = document.createElement('div');

  while (item.firstChild) {
    block.appendChild(item.firstChild);
  }

  if (!block.childNodes.length) {
    block.appendChild(document.createElement('br'));
  }

  const nextList = list.cloneNode(false);
  while (item.nextSibling) {
    nextList.appendChild(item.nextSibling);
  }

  const insertAfter = list.nextSibling;
  parent.insertBefore(block, insertAfter);

  if (nextList.childNodes.length) {
    parent.insertBefore(nextList, block.nextSibling);
  }

  item.remove();

  if (!list.childNodes.length) {
    list.remove();
  }

  setCaretAtStart(block);
  normalizeEditorLists();
}

function setCaretAtStart(element) {
  const selection = window.getSelection();
  const range = document.createRange();

  if (element.firstChild && element.firstChild.nodeType === Node.TEXT_NODE) {
    range.setStart(element.firstChild, 0);
  } else {
    range.setStart(element, 0);
  }

  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
  contentInput.focus();
}

function startImageResize(event) {
  const handle = event.target.closest('.image-resize-handle');
  if (!handle) {
    return;
  }

  const wrapper = handle.closest('.note-media');
  if (!wrapper || !contentInput.contains(wrapper)) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();
  const rect = wrapper.getBoundingClientRect();
  state.resizingImage = {
    wrapper,
    startX: event.clientX,
    startWidth: rect.width
  };
  wrapper.classList.add('is-resizing-active');
  document.body.classList.add('is-image-resizing');
}

function resizeSelectedImage(event) {
  if (!state.resizingImage) {
    return;
  }

  const maxWidth = Math.max(160, contentInput.clientWidth - 56);
  const nextWidth = Math.min(Math.max(state.resizingImage.startWidth + event.clientX - state.resizingImage.startX, 120), maxWidth);
  state.resizingImage.wrapper.style.width = `${Math.round(nextWidth)}px`;
}

function stopImageResize() {
  if (!state.resizingImage) {
    return;
  }

  state.resizingImage.wrapper.classList.remove('is-resizing-active');
  state.resizingImage = null;
  document.body.classList.remove('is-image-resizing');
  debounceSave();
}

function deleteMediaBlock(event) {
  const button = event.target.closest('.media-delete-button');
  if (!button) {
    return false;
  }

  const wrapper = button.closest('.note-media');
  if (!wrapper || !contentInput.contains(wrapper)) {
    return false;
  }

  event.preventDefault();
  event.stopPropagation();
  const next = document.createElement('div');
  next.appendChild(document.createElement('br'));
  wrapper.replaceWith(next);
  setCaretAtStart(next);
  debounceSave();
  return true;
}

async function chooseExportDirectory() {
  const directory = await window.notesApi.chooseExportDirectory();
  if (!directory) {
    return;
  }

  exportDirectoryInput.value = directory;
  localStorage.setItem('exportDirectory', directory);
  exportStatus.textContent = '';
}

async function exportNotesFromSettings() {
  const formats = Array.from(document.querySelectorAll('input[name="exportFormat"]:checked'))
    .map((input) => input.value);
  const directory = exportDirectoryInput.value.trim();

  exportNotesButton.disabled = true;
  exportStatus.textContent = 'Экспорт...';
  try {
    const result = await window.notesApi.exportAllNotes({ formats, directory });
    exportStatus.textContent = `Готово: ${result.written.length} файл(а)`;
  } catch (error) {
    exportStatus.textContent = error.message || 'Не удалось экспортировать';
  } finally {
    exportNotesButton.disabled = false;
  }
}

async function loadDeletedNotes() {
  state.deletedNotes = await window.notesApi.listDeletedNotes();
  if (!state.deletedNotes.some((note) => note.id === state.selectedDeletedNoteId)) {
    state.selectedDeletedNoteId = state.deletedNotes[0]?.id || null;
  }
  renderDeletedNotes();
}

function renderDeletedNotes() {
  deletedNotesList.innerHTML = '';

  if (!state.deletedNotes.length) {
    deletedNotesList.innerHTML = '<div class="deleted-note-empty">Удалённых заметок нет</div>';
    deletedNotePreview.innerHTML = '<div class="deleted-note-empty">Удалённых заметок нет</div>';
    return;
  }

  state.deletedNotes.forEach((note) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'deleted-note-item';
    item.dataset.active = String(note.id === state.selectedDeletedNoteId);
    item.innerHTML = `
      <span>${escapeHtml(note.title || 'Без названия')}</span>
      <small>${escapeHtml(note.folder_name || 'Все заметки')} · ${formatDate(note.deleted_at)}</small>
    `;
    item.addEventListener('click', () => {
      state.selectedDeletedNoteId = note.id;
      renderDeletedNotes();
    });
    deletedNotesList.appendChild(item);
  });

  renderDeletedNotePreview();
}

function renderDeletedNotePreview() {
  const note = state.deletedNotes.find((item) => item.id === state.selectedDeletedNoteId);
  if (!note) {
    deletedNotePreview.innerHTML = '<div class="deleted-note-empty">Выберите удалённую заметку</div>';
    return;
  }

  deletedNotePreview.innerHTML = `
    <div class="deleted-preview-header">
      <div>
        <h3>${escapeHtml(note.title || 'Без названия')}</h3>
        <div class="deleted-preview-meta">${escapeHtml(note.folder_name || 'Все заметки')} · удалено ${formatDate(note.deleted_at)}</div>
      </div>
      <div class="deleted-preview-actions">
        <button type="button" data-deleted-action="restore">Восстановить</button>
        <button type="button" data-deleted-action="purge">Удалить навсегда</button>
      </div>
    </div>
    <div class="deleted-preview-content">${note.content || ''}</div>
  `;
}

async function restoreSelectedDeletedNote() {
  const id = state.selectedDeletedNoteId;
  if (!id) {
    return;
  }

  const restored = await window.notesApi.restoreDeletedNote(id);
  state.selectedFolderId = restored.folder_id || 0;
  state.selectedDeletedNoteId = null;
  await loadFolders();
  await loadNotes();
  await loadDeletedNotes();
  await openNote(restored.id);
}

async function purgeSelectedDeletedNote() {
  const id = state.selectedDeletedNoteId;
  if (!id) {
    return;
  }

  const confirmed = await askConfirm({
    title: 'Удалить навсегда',
    message: 'Заметка будет удалена без возможности восстановления.',
    confirmText: 'Удалить'
  });
  if (!confirmed) {
    return;
  }

  await window.notesApi.purgeDeletedNote(id);
  state.selectedDeletedNoteId = null;
  await loadDeletedNotes();
}

async function clearDeletedNotes() {
  const confirmed = await askConfirm({
    title: 'Очистить удалённые',
    message: 'Все недавно удалённые заметки будут удалены навсегда.',
    confirmText: 'Очистить'
  });
  if (!confirmed) {
    return;
  }

  await window.notesApi.clearDeletedNotes();
  state.selectedDeletedNoteId = null;
  await loadDeletedNotes();
}

async function exportSqliteFromSettings() {
  exportSqliteButton.disabled = true;
  sqliteStatus.textContent = 'Экспорт SQLite...';
  try {
    await saveCurrentNote();
    const result = await window.notesApi.exportSqlite();
    sqliteStatus.textContent = result.canceled ? '' : 'SQLite экспортирован';
  } catch (error) {
    sqliteStatus.textContent = error.message || 'Не удалось экспортировать SQLite';
  } finally {
    exportSqliteButton.disabled = false;
  }
}

async function importSqliteFromSettings() {
  const confirmed = await askConfirm({
    title: 'Импорт SQLite',
    message: 'Текущая база будет заменена выбранной. Перед заменой приложение создаст резервную копию текущей базы.',
    confirmText: 'Импортировать'
  });
  if (!confirmed) {
    return;
  }

  importSqliteButton.disabled = true;
  sqliteStatus.textContent = 'Импорт SQLite...';
  try {
    await saveCurrentNote();
    const result = await window.notesApi.importSqlite();
    if (!result || result.canceled) {
      sqliteStatus.textContent = '';
      return;
    }

    state.selectedFolderId = 0;
    state.selectedNoteId = null;
    state.currentNote = null;
    state.selectionMode = false;
    state.selectedNoteIds.clear();
    clearEditor();
    await loadFolders();
    await loadNotes();
    sqliteStatus.textContent = 'SQLite импортирован';
  } catch (error) {
    sqliteStatus.textContent = error.message || 'Не удалось импортировать SQLite';
  } finally {
    importSqliteButton.disabled = false;
  }
}

async function importNotesFromSettings() {
  importNotesButton.disabled = true;
  importStatus.textContent = 'Импорт...';
  try {
    await saveCurrentNote();
    const result = await window.notesApi.importNotes();
    if (!result || result.canceled) {
      importStatus.textContent = '';
      return;
    }

    state.selectionMode = false;
    state.selectedNoteIds.clear();
    await loadFolders();
    await loadNotes();
    importStatus.textContent = `Готово: папок ${result.folders}, заметок ${result.notes}`;
  } catch (error) {
    importStatus.textContent = error.message || 'Не удалось импортировать';
  } finally {
    importNotesButton.disabled = false;
  }
}

titleInput.addEventListener('input', debounceSave);
contentInput.addEventListener('input', debounceSave);
newNoteButton.addEventListener('click', createNote);
emptyCreateNoteButton.addEventListener('click', createNote);
addFolderButton.addEventListener('click', createFolder);
closeNoteButton.addEventListener('click', closeCurrentNote);
foldersList.addEventListener('scroll', updateFoldersScrollCue);
window.addEventListener('resize', updateFoldersScrollCue);
foldersScrollCue.addEventListener('click', () => {
  foldersList.scrollBy({ top: Math.max(72, foldersList.clientHeight * 0.65), behavior: 'smooth' });
});

editorPanel.addEventListener('click', () => {
  if (state.currentNote) {
    enableEditor();
  }
});

titleInput.addEventListener('focus', enableEditor);
contentInput.addEventListener('focus', enableEditor);

contentInput.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  showEditorMenu(event.clientX, event.clientY);
});

contentInput.addEventListener('click', async (event) => {
  if (deleteMediaBlock(event)) {
    return;
  }

  const link = event.target.closest('a');
  if (!link || !contentInput.contains(link)) {
    return;
  }

  const selection = window.getSelection();
  if (selection && !selection.isCollapsed) {
    return;
  }

  event.preventDefault();
  await window.notesApi.openExternalLink(link.href);
});

contentInput.addEventListener('mousedown', startImageResize);

contentInput.addEventListener('paste', async (event) => {
  const files = Array.from(event.clipboardData?.files || []);
  const image = files.find((file) => file.type.startsWith('image/'));
  if (!image) {
    return;
  }

  event.preventDefault();
  await insertImageFile(image);
});

contentInput.addEventListener('change', (event) => {
  if (event.target.matches('.check-list input[type="checkbox"]')) {
    syncChecklistAttributes();
    debounceSave();
  }
});

contentInput.addEventListener('keydown', (event) => {
  if (event.key === 'Backspace' && handleListBackspace()) {
    event.preventDefault();
    return;
  }

  const command = event.ctrlKey || event.metaKey;
  if (!command) {
    return;
  }

  if (event.code === 'KeyA' && selectActiveCodeBlock()) {
    event.preventDefault();
    return;
  }

  if (event.code === 'KeyB') {
    event.preventDefault();
    applyEditorFormat('bold');
  }

  if (event.code === 'KeyI') {
    event.preventDefault();
    applyEditorFormat('italic');
  }

  if (event.code === 'KeyU') {
    event.preventDefault();
    applyEditorFormat('underline');
  }

  if (event.code === 'KeyK') {
    event.preventDefault();
    applyEditorFormat('link');
  }

  if (event.shiftKey && event.code === 'KeyX') {
    event.preventDefault();
    applyEditorFormat('strike');
  }

  if (event.shiftKey && event.code === 'KeyM') {
    event.preventDefault();
    applyEditorFormat('mono');
  }

  if (event.shiftKey && event.code === 'KeyP') {
    event.preventDefault();
    applyEditorFormat('spoiler');
  }

  if (event.shiftKey && event.code === 'KeyN') {
    event.preventDefault();
    applyEditorFormat('clear');
  }

  if (event.shiftKey && event.code === 'Period') {
    event.preventDefault();
    applyEditorFormat('quote');
  }

  if (event.shiftKey && event.code === 'Digit8') {
    event.preventDefault();
    applyEditorFormat('bullet');
  }

  if (event.shiftKey && event.code === 'Digit7') {
    event.preventDefault();
    applyEditorFormat('number-dot');
  }

  if (event.shiftKey && event.code === 'Digit9') {
    event.preventDefault();
    applyEditorFormat('number-paren');
  }
});

searchInput.addEventListener('input', () => {
  clearTimeout(state.searchTimer);
  state.searchTimer = setTimeout(loadNotes, 150);
});

bulkPinButton.addEventListener('click', pinSelectedNotes);
bulkDeleteButton.addEventListener('click', deleteSelectedNotes);
bulkCancelButton.addEventListener('click', clearNoteSelection);

settingsButton.addEventListener('click', (event) => {
  event.stopPropagation();
  showSettings();
});

closeSettingsButton.addEventListener('click', hideSettings);
chooseExportDirectoryButton.addEventListener('click', chooseExportDirectory);
exportSqliteButton.addEventListener('click', exportSqliteFromSettings);
importSqliteButton.addEventListener('click', importSqliteFromSettings);
exportNotesButton.addEventListener('click', exportNotesFromSettings);
importNotesButton.addEventListener('click', importNotesFromSettings);
clearDeletedNotesButton.addEventListener('click', clearDeletedNotes);

deletedNotePreview.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-deleted-action]');
  if (!button) {
    return;
  }

  if (button.dataset.deletedAction === 'restore') {
    await restoreSelectedDeletedNote();
  }

  if (button.dataset.deletedAction === 'purge') {
    await purgeSelectedDeletedNote();
  }
});

themeToggle.addEventListener('change', () => {
  localStorage.setItem('theme', themeToggle.checked ? 'dark' : 'light');
  applyTheme();
});

fontSelect.addEventListener('change', () => {
  localStorage.setItem('editorFont', fontSelect.value);
  applyFont();
});

scaleRange.addEventListener('input', () => {
  updateScalePreview(scaleRange.value);
});

applyScaleButton.addEventListener('click', () => {
  localStorage.setItem('appScale', scaleRange.value);
  applyScale();
});

cancelScaleButton.addEventListener('click', applyScale);

folderMenu.addEventListener('mousedown', (event) => {
  event.stopPropagation();
});

noteMenu.addEventListener('mousedown', (event) => {
  event.stopPropagation();
});

editorMenu.addEventListener('mousedown', (event) => {
  event.preventDefault();
  event.stopPropagation();
});

formatMenu.addEventListener('mousedown', (event) => {
  event.preventDefault();
  event.stopPropagation();
});

editorMenu.addEventListener('mouseover', (event) => {
  const button = event.target.closest('button');
  if (button && button.dataset.command === 'formatting') {
    showFormatMenu();
  }
});

editorMenu.addEventListener('click', async (event) => {
  event.stopPropagation();
  const button = event.target.closest('button');
  const command = button ? button.dataset.command : null;
  if (!command) {
    return;
  }

  if (command === 'formatting') {
    showFormatMenu();
    return;
  }

  if (command === 'spellcheck') {
    contentInput.spellcheck = !contentInput.spellcheck;
    contentInput.focus();
    return;
  }

  await runEditorCommand(command);
  hideEditorMenu();
});

formatMenu.addEventListener('click', (event) => {
  event.stopPropagation();
  const button = event.target.closest('button');
  const format = button ? button.dataset.format : null;
  if (!format) {
    return;
  }

  applyEditorFormat(format);
  hideEditorMenu();
});

folderMenu.addEventListener('click', async (event) => {
  event.stopPropagation();
  const button = event.target.closest('button');
  const action = button ? button.dataset.action : null;
  if (!action) {
    return;
  }

  if (action === 'rename') {
    await renameContextFolder();
    hideFolderMenu();
  }

  if (action === 'icon') {
    openIconDialog();
  }

  if (action === 'delete') {
    await deleteContextFolder();
    hideFolderMenu();
  }
});

noteMenu.addEventListener('click', async (event) => {
  event.stopPropagation();
  const button = event.target.closest('button');
  const action = button ? button.dataset.noteAction : null;
  const note = state.contextNote;
  if (!action || !note) {
    return;
  }

  if (action === 'select') {
    enterSelectionMode(note.id);
  }

  if (action === 'pin') {
    await toggleNotePinned(note);
  }

  if (action === 'duplicate') {
    await duplicateContextNote();
  }

  if (action === 'delete') {
    await deleteNote(note.id);
  }

  hideNoteMenu();
});

cancelRenameButton.addEventListener('click', closeRenameDialog);
saveRenameButton.addEventListener('click', saveRenamedFolder);

renameFolderInput.addEventListener('keydown', async (event) => {
  if (event.key === 'Enter') {
    await saveRenamedFolder();
  }

  if (event.key === 'Escape') {
    closeRenameDialog();
  }
});

renameDialog.addEventListener('mousedown', (event) => {
  if (event.target === renameDialog) {
    closeRenameDialog();
  }
});

cancelIconButton.addEventListener('click', closeIconDialog);

iconDialog.addEventListener('mousedown', (event) => {
  if (event.target === iconDialog) {
    closeIconDialog();
  }
});

cancelLinkButton.addEventListener('click', closeLinkDialog);
saveLinkButton.addEventListener('click', saveLinkFromDialog);

linkUrlInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    saveLinkFromDialog();
  }

  if (event.key === 'Escape') {
    closeLinkDialog();
  }
});

linkTextInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    linkUrlInput.focus();
  }

  if (event.key === 'Escape') {
    closeLinkDialog();
  }
});

linkDialog.addEventListener('mousedown', (event) => {
  if (event.target === linkDialog) {
    closeLinkDialog();
  }
});

noteImageInput.addEventListener('change', async () => {
  await insertImageFile(noteImageInput.files[0]);
});

cancelConfirmButton.addEventListener('click', () => closeConfirmDialog(false));
confirmActionButton.addEventListener('click', () => closeConfirmDialog(true));

confirmDialog.addEventListener('mousedown', (event) => {
  if (event.target === confirmDialog) {
    closeConfirmDialog(false);
  }
});

window.addEventListener('beforeunload', () => {
  if (state.currentNote && state.dirty) {
    window.notesApi.updateNote({
      id: state.currentNote.id,
      title: titleInput.value,
      content: getEditorContentForSave()
    });
  }
});

document.addEventListener('click', (event) => {
  if (!folderMenu.contains(event.target)) {
    hideFolderMenu();
  }

  if (!noteMenu.contains(event.target)) {
    hideNoteMenu();
  }

  if (!editorMenu.contains(event.target)) {
    hideEditorMenu();
  }

  if (!formatMenu.contains(event.target) && !editorMenu.contains(event.target)) {
    hideFormatMenu();
  }
});

async function init() {
  applyTheme();
  applyFont();
  applyScale();
  restorePanelWidth();
  setupResize();
  updateEditorState();
  await loadFolders();
  await loadNotes();
}

init();
