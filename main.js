const { app, BrowserWindow, ipcMain, Menu, shell, dialog, Tray, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

let db;
let mainWindow;
let tray;
let isQuitting = false;
const iconPath = path.join(__dirname, 'assets', 'app-icon.png');
const dbFileName = 'notes.sqlite';
const maxAutoBackups = 10;

if (process.platform === 'win32') {
  app.setAppUserModelId('noteapp');
}

function getDatabasePath() {
  return path.join(app.getPath('userData'), dbFileName);
}

function getBackupsDirectory() {
  return path.join(app.getPath('userData'), 'backups');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 760,
    minWidth: 860,
    minHeight: 520,
    backgroundColor: '#101114',
    icon: iconPath,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.on('close', (event) => {
    if (isQuitting) {
      return;
    }

    event.preventDefault();
    mainWindow.hide();
  });

  mainWindow.loadFile('index.html');
}

function showMainWindow() {
  if (!mainWindow) {
    createWindow();
  }

  if (mainWindow.isMinimized()) {
    mainWindow.restore();
  }

  mainWindow.show();
  mainWindow.focus();
}

function createTray() {
  if (tray) {
    return;
  }

  const icon = nativeImage.createFromPath(iconPath);
  tray = new Tray(icon.resize({ width: 16, height: 16 }));
  tray.setToolTip('Заметки');
  tray.setContextMenu(Menu.buildFromTemplate([
    {
      label: 'Открыть заметки',
      click: showMainWindow
    },
    {
      label: 'Закрыть приложение',
      click: () => {
        isQuitting = true;
        app.quit();
      }
    }
  ]));
  tray.on('click', showMainWindow);
}

function initDatabase() {
  const dbPath = getDatabasePath();
  db = new Database(dbPath);
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS folders (
      id INTEGER PRIMARY KEY,
      name TEXT UNIQUE,
      icon TEXT,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY,
      folder_id INTEGER,
      title TEXT,
      content TEXT,
      created_at DATETIME,
      updated_at DATETIME,
      deleted_at DATETIME,
      FOREIGN KEY(folder_id) REFERENCES folders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS note_pins (
      note_id INTEGER,
      folder_id INTEGER,
      pinned INTEGER DEFAULT 1,
      PRIMARY KEY(note_id, folder_id),
      FOREIGN KEY(note_id) REFERENCES notes(id) ON DELETE CASCADE
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS notes_fts USING fts5(
      title,
      content,
      content='notes',
      content_rowid='id'
    );

    CREATE TRIGGER IF NOT EXISTS notes_ai AFTER INSERT ON notes BEGIN
      INSERT INTO notes_fts(rowid, title, content) VALUES (new.id, new.title, new.content);
    END;

    CREATE TRIGGER IF NOT EXISTS notes_ad AFTER DELETE ON notes BEGIN
      INSERT INTO notes_fts(notes_fts, rowid, title, content) VALUES ('delete', old.id, old.title, old.content);
    END;

    CREATE TRIGGER IF NOT EXISTS notes_au AFTER UPDATE ON notes BEGIN
      INSERT INTO notes_fts(notes_fts, rowid, title, content) VALUES ('delete', old.id, old.title, old.content);
      INSERT INTO notes_fts(rowid, title, content) VALUES (new.id, new.title, new.content);
    END;
  `);

  ensureColumn('folders', 'sort_order', 'INTEGER DEFAULT 0');
  ensureColumn('notes', 'deleted_at', 'DATETIME');

  const specialFolder = db.prepare('SELECT id FROM folders WHERE id = 0').get();
  if (!specialFolder) {
    db.prepare('INSERT INTO folders (id, name, icon, sort_order) VALUES (?, ?, ?, ?)').run(0, 'Все заметки', 'archive', -1);
  }

  migrateDeletedNotesTable();

  const personalFolder = db.prepare('SELECT id FROM folders WHERE name = ?').get('Личное');
  if (!personalFolder) {
    const personal = db.prepare('INSERT INTO folders (name, icon, sort_order) VALUES (?, ?, ?)').run('Личное', 'home', 1);
    const now = new Date().toISOString();
    db.prepare(`
      INSERT INTO notes (folder_id, title, content, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(personal.lastInsertRowid, 'Тестовая заметка', 'Это первая заметка в приложении.', now, now);
  }

  normalizeLegacyIcons();
  normalizeFolderOrder();
  db.prepare("INSERT INTO notes_fts(notes_fts) VALUES ('rebuild')").run();
}

function ensureColumn(table, column, definition) {
  const columns = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!columns.some((item) => item.name === column)) {
    db.prepare(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`).run();
  }
}

function tableExists(name) {
  return Boolean(db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").get(name));
}

function migrateDeletedNotesTable() {
  if (!tableExists('deleted_notes')) {
    return;
  }

  const deletedNotes = db.prepare(`
    SELECT folder_id, title, content, created_at, updated_at, deleted_at
    FROM deleted_notes
    ORDER BY id ASC
  `).all();

  const folderExists = db.prepare('SELECT id FROM folders WHERE id = ?');
  const insert = db.prepare(`
    INSERT INTO notes (folder_id, title, content, created_at, updated_at, deleted_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const transaction = db.transaction((items) => {
    items.forEach((note) => {
      const targetFolderId = folderExists.get(note.folder_id) ? note.folder_id : 0;
      insert.run(
        targetFolderId,
        note.title,
        note.content,
        note.created_at,
        note.updated_at,
        note.deleted_at || new Date().toISOString()
      );
    });
    db.prepare('DROP TABLE deleted_notes').run();
  });

  transaction(deletedNotes);
}

function normalizeFolderOrder() {
  db.prepare('UPDATE folders SET sort_order = -1 WHERE id = 0').run();
  const folders = db.prepare('SELECT id FROM folders WHERE id != 0 ORDER BY sort_order ASC, id ASC').all();
  const update = db.prepare('UPDATE folders SET sort_order = ? WHERE id = ?');
  const transaction = db.transaction((items) => {
    items.forEach((folder, index) => update.run(index + 1, folder.id));
  });
  transaction(folders);
}

function normalizeLegacyIcons() {
  db.prepare("UPDATE folders SET icon = 'archive' WHERE id = 0").run();
  db.prepare("UPDATE folders SET icon = 'home' WHERE name = ? AND icon IN ('🏠', '📁', 'folder')").run('Личное');
  db.prepare("UPDATE folders SET icon = 'folder' WHERE icon IS NULL OR icon = '' OR icon = '📁'").run();
}

function getFolders() {
  return db.prepare('SELECT id, name, icon, sort_order FROM folders ORDER BY id = 0 DESC, sort_order ASC, id ASC').all();
}

function updateFolderOrder(ids) {
  const folderIds = Array.isArray(ids)
    ? ids.map((id) => Number(id)).filter((id) => id > 0)
    : [];

  const existing = db.prepare('SELECT id FROM folders WHERE id != 0 ORDER BY sort_order ASC, id ASC').all().map((folder) => folder.id);
  const ordered = [...new Set([...folderIds, ...existing])].filter((id) => existing.includes(id));
  const update = db.prepare('UPDATE folders SET sort_order = ? WHERE id = ?');
  const transaction = db.transaction((items) => {
    items.forEach((id, index) => update.run(index + 1, id));
  });
  transaction(ordered);
  return getFolders();
}

function getNotes(folderId) {
  const listFolderId = Number(folderId);
  if (listFolderId === 0) {
    return db.prepare(`
      SELECT
        notes.id,
        notes.folder_id,
        notes.title,
        notes.content,
        notes.created_at,
        notes.updated_at,
        folders.name AS folder_name,
        COALESCE(note_pins.pinned, 0) AS pinned
      FROM notes
      LEFT JOIN folders ON folders.id = notes.folder_id
      LEFT JOIN note_pins ON note_pins.note_id = notes.id AND note_pins.folder_id = ?
      WHERE notes.deleted_at IS NULL
      ORDER BY COALESCE(note_pins.pinned, 0) DESC, datetime(notes.updated_at) DESC, notes.id DESC
    `).all(listFolderId);
  }

  return db.prepare(`
    SELECT
      notes.id,
      notes.folder_id,
      notes.title,
      notes.content,
      notes.created_at,
      notes.updated_at,
      folders.name AS folder_name,
      COALESCE(note_pins.pinned, 0) AS pinned
    FROM notes
    LEFT JOIN folders ON folders.id = notes.folder_id
    LEFT JOIN note_pins ON note_pins.note_id = notes.id AND note_pins.folder_id = ?
    WHERE notes.folder_id = ? AND notes.deleted_at IS NULL
    ORDER BY COALESCE(note_pins.pinned, 0) DESC, datetime(notes.updated_at) DESC, notes.id DESC
  `).all(listFolderId, listFolderId);
}

function searchNotes(query) {
  const ftsQuery = buildFtsQuery(query);
  if (!ftsQuery) {
    return getNotes(0);
  }

  return db.prepare(`
    SELECT
      notes.id,
      notes.folder_id,
      notes.title,
      notes.content,
      notes.created_at,
      notes.updated_at,
      folders.name AS folder_name,
      COALESCE(note_pins.pinned, 0) AS pinned,
      snippet(notes_fts, -1, '[[[', ']]]', '…', 18) AS search_snippet
    FROM notes_fts
    JOIN notes ON notes.id = notes_fts.rowid
    LEFT JOIN folders ON folders.id = notes.folder_id
    LEFT JOIN note_pins ON note_pins.note_id = notes.id AND note_pins.folder_id = 0
    WHERE notes_fts MATCH ? AND notes.deleted_at IS NULL
    ORDER BY COALESCE(note_pins.pinned, 0) DESC, bm25(notes_fts), datetime(notes.updated_at) DESC, notes.id DESC
  `).all(ftsQuery);
}

function buildFtsQuery(query) {
  return String(query || '')
    .trim()
    .split(/\s+/)
    .map((token) => token.replace(/[^\p{L}\p{N}_-]/gu, ''))
    .filter(Boolean)
    .map((token) => `"${token.replaceAll('"', '""')}"*`)
    .join(' ');
}

function getNote(id) {
  return db.prepare(`
    SELECT
      notes.id,
      notes.folder_id,
      notes.title,
      notes.content,
      notes.created_at,
      notes.updated_at,
      folders.name AS folder_name
    FROM notes
    LEFT JOIN folders ON folders.id = notes.folder_id
    WHERE notes.id = ? AND notes.deleted_at IS NULL
  `).get(id);
}

function createFolder({ name, icon }) {
  const cleanName = String(name || '').trim();
  const cleanIcon = String(icon || 'folder').trim() || 'folder';
  if (!cleanName) {
    throw new Error('Название папки не может быть пустым');
  }

  const nextOrder = db.prepare('SELECT COALESCE(MAX(sort_order), 0) + 1 AS value FROM folders WHERE id != 0').get().value;
  const result = db.prepare('INSERT INTO folders (name, icon, sort_order) VALUES (?, ?, ?)').run(cleanName, cleanIcon, nextOrder);
  return db.prepare('SELECT id, name, icon, sort_order FROM folders WHERE id = ?').get(result.lastInsertRowid);
}

function renameFolder({ id, name, icon }) {
  const folderId = Number(id);
  if (folderId === 0) {
    throw new Error('Специальную папку нельзя изменить');
  }

  const cleanName = String(name || '').trim();
  const cleanIcon = String(icon || 'folder').trim() || 'folder';
  if (!cleanName) {
    throw new Error('Название папки не может быть пустым');
  }

  db.prepare('UPDATE folders SET name = ?, icon = ? WHERE id = ?').run(cleanName, cleanIcon, folderId);
  return db.prepare('SELECT id, name, icon, sort_order FROM folders WHERE id = ?').get(folderId);
}

function deleteFolder(id) {
  const folderId = Number(id);
  if (folderId === 0) {
    throw new Error('Специальную папку нельзя удалить');
  }

  softDeleteNotesInFolder(folderId);
  db.prepare('DELETE FROM folders WHERE id = ?').run(folderId);
  normalizeFolderOrder();
  return true;
}

function createNote(folderId) {
  let targetFolderId = Number(folderId);
  if (!targetFolderId) {
    const fallback = db.prepare('SELECT id FROM folders WHERE id != 0 ORDER BY sort_order ASC, id ASC LIMIT 1').get();
    if (!fallback) {
      const created = createFolder({ name: 'Без папки', icon: 'folder' });
      targetFolderId = created.id;
    } else {
      targetFolderId = fallback.id;
    }
  }

  const now = new Date().toISOString();
  const result = db.prepare(`
    INSERT INTO notes (folder_id, title, content, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(targetFolderId, 'Новая заметка', '', now, now);

  return getNote(result.lastInsertRowid);
}

function duplicateNote(id) {
  const source = getNote(id);
  if (!source) {
    throw new Error('Заметка не найдена');
  }

  const now = new Date().toISOString();
  const result = db.prepare(`
    INSERT INTO notes (folder_id, title, content, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(source.folder_id, `${source.title || 'Без названия'} копия`, source.content || '', now, now);

  return getNote(result.lastInsertRowid);
}

function updateNote({ id, title, content }) {
  const noteId = Number(id);
  const cleanTitle = String(title || '').trim() || 'Без названия';
  const cleanContent = String(content || '');
  const now = new Date().toISOString();

  db.prepare(`
    UPDATE notes
    SET title = ?, content = ?, updated_at = ?
    WHERE id = ? AND deleted_at IS NULL
  `).run(cleanTitle, cleanContent, now, noteId);

  return getNote(noteId);
}

function setNotePinned({ id, folderId, pinned }) {
  const noteId = Number(id);
  const listFolderId = Number(folderId);
  const value = pinned ? 1 : 0;
  if (value) {
    db.prepare(`
      INSERT INTO note_pins (note_id, folder_id, pinned)
      VALUES (?, ?, 1)
      ON CONFLICT(note_id, folder_id) DO UPDATE SET pinned = 1
    `).run(noteId, listFolderId);
  } else {
    db.prepare('DELETE FROM note_pins WHERE note_id = ? AND folder_id = ?').run(noteId, listFolderId);
  }
  return { ...getNote(noteId), pinned: value };
}

function setNotesPinned({ ids, folderId, pinned }) {
  const noteIds = normalizeNoteIds(ids);
  const listFolderId = Number(folderId);
  const value = pinned ? 1 : 0;
  const pin = db.prepare(`
    INSERT INTO note_pins (note_id, folder_id, pinned)
    VALUES (?, ?, 1)
    ON CONFLICT(note_id, folder_id) DO UPDATE SET pinned = 1
  `);
  const unpin = db.prepare('DELETE FROM note_pins WHERE note_id = ? AND folder_id = ?');
  const transaction = db.transaction(() => {
    noteIds.forEach((noteId) => {
      if (value) {
        pin.run(noteId, listFolderId);
      } else {
        unpin.run(noteId, listFolderId);
      }
    });
  });
  transaction();
  return true;
}

function moveNote({ id, folderId }) {
  const noteId = Number(id);
  const targetFolderId = Number(folderId);
  if (!targetFolderId) {
    throw new Error('Нельзя переместить заметку в специальную папку');
  }

  const folder = db.prepare('SELECT id FROM folders WHERE id = ? AND id != 0').get(targetFolderId);
  if (!folder) {
    throw new Error('Папка не найдена');
  }

  const now = new Date().toISOString();
  db.prepare('UPDATE notes SET folder_id = ?, updated_at = ? WHERE id = ? AND deleted_at IS NULL').run(targetFolderId, now, noteId);
  return getNote(noteId);
}

function moveNotes({ ids, folderId }) {
  const noteIds = normalizeNoteIds(ids);
  const targetFolderId = Number(folderId);
  if (!targetFolderId) {
    throw new Error('Нельзя переместить заметки в специальную папку');
  }

  const folder = db.prepare('SELECT id FROM folders WHERE id = ? AND id != 0').get(targetFolderId);
  if (!folder) {
    throw new Error('Папка не найдена');
  }

  const now = new Date().toISOString();
  const update = db.prepare('UPDATE notes SET folder_id = ?, updated_at = ? WHERE id = ? AND deleted_at IS NULL');
  const transaction = db.transaction(() => {
    noteIds.forEach((noteId) => update.run(targetFolderId, now, noteId));
  });
  transaction();
  return true;
}

function deleteNote(id) {
  const noteId = Number(id);
  const now = new Date().toISOString();
  db.prepare('UPDATE notes SET deleted_at = ?, updated_at = ? WHERE id = ? AND deleted_at IS NULL').run(now, now, noteId);
  db.prepare('DELETE FROM note_pins WHERE note_id = ?').run(noteId);
  return true;
}

function deleteNotes(ids) {
  const noteIds = normalizeNoteIds(ids);
  const now = new Date().toISOString();
  const removePins = db.prepare('DELETE FROM note_pins WHERE note_id = ?');
  const markDeleted = db.prepare('UPDATE notes SET deleted_at = ?, updated_at = ? WHERE id = ? AND deleted_at IS NULL');
  const transaction = db.transaction(() => {
    noteIds.forEach((noteId) => {
      markDeleted.run(now, now, noteId);
      removePins.run(noteId);
    });
  });
  transaction();
  return true;
}

function softDeleteNotesInFolder(folderId) {
  const targetFolderId = Number(folderId);
  const now = new Date().toISOString();
  db.prepare('DELETE FROM note_pins WHERE folder_id = ?').run(targetFolderId);
  db.prepare('DELETE FROM note_pins WHERE note_id IN (SELECT id FROM notes WHERE folder_id = ?)').run(targetFolderId);
  db.prepare(`
    UPDATE notes
    SET folder_id = 0,
        deleted_at = COALESCE(deleted_at, ?),
        updated_at = ?
    WHERE folder_id = ?
  `).run(now, now, targetFolderId);
}

function getDeletedNotes() {
  return db.prepare(`
    SELECT
      notes.id,
      notes.id AS original_id,
      notes.folder_id,
      folders.name AS folder_name,
      notes.title,
      notes.content,
      notes.created_at,
      notes.updated_at,
      notes.deleted_at
    FROM notes
    LEFT JOIN folders ON folders.id = notes.folder_id
    WHERE notes.deleted_at IS NOT NULL
    ORDER BY datetime(notes.deleted_at) DESC, notes.id DESC
  `).all();
}

function restoreDeletedNote(id) {
  const deleted = db.prepare('SELECT * FROM notes WHERE id = ? AND deleted_at IS NOT NULL').get(Number(id));
  if (!deleted) {
    throw new Error('Удалённая заметка не найдена');
  }

  const folder = db.prepare('SELECT id FROM folders WHERE id = ?').get(deleted.folder_id);
  const targetFolderId = folder ? deleted.folder_id : 0;
  db.prepare(`
    UPDATE notes
    SET folder_id = ?,
        deleted_at = NULL,
        updated_at = ?
    WHERE id = ? AND deleted_at IS NOT NULL
  `).run(targetFolderId, new Date().toISOString(), deleted.id);
  return getNote(deleted.id);
}

function purgeDeletedNote(id) {
  db.prepare('DELETE FROM notes WHERE id = ? AND deleted_at IS NOT NULL').run(Number(id));
  return true;
}

function clearDeletedNotes() {
  db.prepare('DELETE FROM notes WHERE deleted_at IS NOT NULL').run();
  return true;
}

async function exportSqliteDatabase(event) {
  const window = BrowserWindow.fromWebContents(event.sender);
  const result = await dialog.showSaveDialog(window, {
    title: 'Экспорт базы SQLite',
    defaultPath: 'notes.sqlite',
    filters: [{ name: 'SQLite', extensions: ['sqlite', 'db'] }]
  });

  if (result.canceled || !result.filePath) {
    return { canceled: true, filePath: '' };
  }

  if (db) {
    db.pragma('wal_checkpoint(TRUNCATE)');
  }

  fs.copyFileSync(getDatabasePath(), result.filePath);
  return { canceled: false, filePath: result.filePath };
}

async function importSqliteDatabase(event) {
  const window = BrowserWindow.fromWebContents(event.sender);
  const result = await dialog.showOpenDialog(window, {
    title: 'Импорт базы SQLite',
    properties: ['openFile'],
    filters: [{ name: 'SQLite', extensions: ['sqlite', 'db'] }]
  });

  if (result.canceled || !result.filePaths.length) {
    return { canceled: true, backupPath: '' };
  }

  const sourcePath = result.filePaths[0];
  validateSqliteImport(sourcePath);

  const currentPath = getDatabasePath();
  const backupPath = path.join(app.getPath('userData'), `notes-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.sqlite`);
  if (db) {
    db.close();
    db = null;
  }

  if (fs.existsSync(currentPath)) {
    fs.copyFileSync(currentPath, backupPath);
  }

  fs.copyFileSync(sourcePath, currentPath);
  initDatabase();
  return { canceled: false, backupPath };
}

function validateSqliteImport(filePath) {
  let importedDb;
  try {
    importedDb = new Database(filePath, { readonly: true, fileMustExist: true });
    const tables = importedDb.prepare(`
      SELECT name FROM sqlite_master
      WHERE type IN ('table', 'view') AND name IN ('folders', 'notes', 'note_pins')
    `).all().map((row) => row.name);
    if (!tables.includes('folders') || !tables.includes('notes')) {
      throw new Error('Это не база заметок');
    }
  } finally {
    if (importedDb) {
      importedDb.close();
    }
  }
}

async function chooseExportDirectory(event) {
  const window = BrowserWindow.fromWebContents(event.sender);
  const result = await dialog.showOpenDialog(window, {
    title: 'Выбрать папку для экспорта',
    properties: ['openDirectory', 'createDirectory']
  });

  return result.canceled ? '' : result.filePaths[0];
}

async function exportAllNotes({ formats, directory } = {}) {
  const selectedFormats = [...new Set((Array.isArray(formats) ? formats : [])
    .map((format) => String(format).toLowerCase())
    .filter((format) => ['md', 'txt', 'html', 'pdf'].includes(format)))];
  const targetDirectory = String(directory || '').trim();
  if (!selectedFormats.length) {
    throw new Error('Выберите хотя бы один формат');
  }

  if (!targetDirectory || !fs.existsSync(targetDirectory)) {
    throw new Error('Выберите папку для экспорта');
  }

  const data = getExportData();
  const written = [];
  const basePath = path.join(targetDirectory, 'notes-export');

  if (selectedFormats.includes('md')) {
    const filePath = `${basePath}.md`;
    fs.writeFileSync(filePath, buildMarkdownExport(data), 'utf8');
    written.push(filePath);
  }

  if (selectedFormats.includes('txt')) {
    const filePath = `${basePath}.txt`;
    fs.writeFileSync(filePath, buildTextExport(data), 'utf8');
    written.push(filePath);
  }

  if (selectedFormats.includes('html')) {
    const filePath = `${basePath}.html`;
    fs.writeFileSync(filePath, buildHtmlExport(data), 'utf8');
    written.push(filePath);
  }

  if (selectedFormats.includes('pdf')) {
    const filePath = `${basePath}.pdf`;
    await writePdfExport(filePath, buildHtmlExport(data));
    written.push(filePath);
  }

  return { written };
}

function getExportData() {
  const folders = db.prepare(`
    SELECT id, name
    FROM folders
    WHERE id != 0
    ORDER BY sort_order ASC, id ASC
  `).all();

  const notes = db.prepare(`
    SELECT notes.id, notes.folder_id, notes.title, notes.content, notes.created_at, notes.updated_at, folders.name AS folder_name
    FROM notes
    LEFT JOIN folders ON folders.id = notes.folder_id
    WHERE notes.deleted_at IS NULL
    ORDER BY folders.sort_order ASC, notes.folder_id ASC, datetime(notes.updated_at) DESC, notes.id DESC
  `).all();

  return { folders, notes };
}

function buildMarkdownExport({ folders, notes }) {
  return folders.map((folder) => {
    const folderNotes = notes.filter((note) => note.folder_id === folder.id);
    const body = folderNotes.map((note) => [
      `## ${note.title || 'Без названия'}`,
      `Обновлено: ${formatExportDate(note.updated_at)}`,
      '',
      htmlToMarkdown(sanitizeExportHtml(note.content || ''))
    ].join('\n')).join('\n\n');
    return [`# ${folder.name}`, body || '_Заметок нет_'].join('\n\n');
  }).join('\n\n');
}

function buildTextExport({ folders, notes }) {
  return folders.map((folder) => {
    const folderNotes = notes.filter((note) => note.folder_id === folder.id);
    const body = folderNotes.map((note) => [
      note.title || 'Без названия',
      `Обновлено: ${formatExportDate(note.updated_at)}`,
      '',
      htmlToText(sanitizeExportHtml(note.content || ''))
    ].join('\n')).join('\n\n---\n\n');
    return [folder.name.toUpperCase(), ''.padEnd(folder.name.length, '='), '', body || 'Заметок нет'].join('\n');
  }).join('\n\n\n');
}

function buildHtmlExport({ folders, notes }) {
  const content = folders.map((folder) => {
    const folderNotes = notes.filter((note) => note.folder_id === folder.id);
    const body = folderNotes.map((note) => `
      <article class="note">
        <h2>${escapeHtmlMain(note.title || 'Без названия')}</h2>
        <div class="meta">Обновлено: ${escapeHtmlMain(formatExportDate(note.updated_at))}</div>
        <div class="note-content">${sanitizeExportHtml(note.content || '')}</div>
      </article>
    `).join('');
    return `
      <section class="folder">
        <h1>${escapeHtmlMain(folder.name)}</h1>
        ${body || '<p class="empty">Заметок нет</p>'}
      </section>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>Экспорт заметок</title>
  <style>
    body { margin: 40px; color: #17191f; font-family: Arial, sans-serif; line-height: 1.55; }
    h1 { margin: 0 0 18px; padding-bottom: 10px; border-bottom: 1px solid #d8dde6; }
    h2 { margin: 0 0 6px; }
    .folder { margin-bottom: 42px; break-after: page; }
    .note { margin: 0 0 26px; }
    .meta, .empty { color: #687081; font-size: 13px; }
    .note-content { margin-top: 12px; }
    img { max-width: 100%; height: auto; }
    pre { padding: 12px; border: 1px solid #d8dde6; border-radius: 10px; background: #f4f5f7; white-space: pre-wrap; }
    code { font-family: "Courier New", monospace; }
    blockquote, .inline-quote { border-left: 3px solid #1b6ef3; padding-left: 10px; color: #687081; }
  </style>
</head>
<body>${content}</body>
</html>`;
}

async function writePdfExport(filePath, html) {
  const win = new BrowserWindow({
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  await win.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);
  const buffer = await win.webContents.printToPDF({
    printBackground: true,
    pageSize: 'A4',
    margins: { marginType: 'default' }
  });
  fs.writeFileSync(filePath, buffer);
  win.destroy();
}

function htmlToText(html) {
  return String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(div|p|li|h[1-6]|blockquote|pre)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function sanitizeExportHtml(html) {
  return String(html || '')
    .replace(/<button[^>]*class="[^"]*media-delete-button[^"]*"[^>]*>[\s\S]*?<\/button>/gi, '')
    .replace(/<span[^>]*class="[^"]*image-resize-handle[^"]*"[^>]*><\/span>/gi, '')
    .replace(/<mark[^>]*class="[^"]*search-hit[^"]*"[^>]*>([\s\S]*?)<\/mark>/gi, '$1');
}

function htmlToMarkdown(html) {
  return htmlToText(html);
}

function formatExportDate(value) {
  if (!value) {
    return '';
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value));
}

function escapeHtmlMain(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

async function importNotesFromFiles(event) {
  const window = BrowserWindow.fromWebContents(event.sender);
  const result = await dialog.showOpenDialog(window, {
    title: 'Импорт заметок',
    properties: ['openFile', 'multiSelections'],
    filters: [
      { name: 'Заметки', extensions: ['html', 'md', 'txt'] },
      { name: 'HTML', extensions: ['html'] },
      { name: 'Markdown', extensions: ['md'] },
      { name: 'Text', extensions: ['txt'] }
    ]
  });

  if (result.canceled || !result.filePaths.length) {
    return { canceled: true, folders: 0, notes: 0 };
  }

  const summary = { canceled: false, folders: 0, notes: 0 };
  result.filePaths.forEach((filePath) => {
    const imported = importNotesFile(filePath);
    summary.folders += imported.folders;
    summary.notes += imported.notes;
  });
  return summary;
}

function importNotesFile(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const content = fs.readFileSync(filePath, 'utf8');
  if (extension === '.html') {
    return importParsedNotes(parseHtmlImport(content, filePath));
  }

  if (extension === '.md') {
    return importParsedNotes(parseMarkdownImport(content, filePath));
  }

  if (extension === '.txt') {
    return importParsedNotes(parseTextImport(content, filePath));
  }

  throw new Error('Этот формат импорта не поддерживается');
}

function importParsedNotes(folders) {
  const summary = { folders: 0, notes: 0 };
  const transaction = db.transaction(() => {
    folders.forEach((folder) => {
      const notes = folder.notes.filter((note) => (note.title || note.content || '').trim());
      if (!notes.length) {
        return;
      }

      const folderId = createUniqueFolder(folder.name || 'Импорт').id;
      summary.folders += 1;
      notes.forEach((note) => {
        insertImportedNote(folderId, note.title || 'Без названия', note.content || '');
        summary.notes += 1;
      });
    });
  });
  transaction();
  return summary;
}

function createUniqueFolder(name) {
  const baseName = String(name || 'Импорт').trim() || 'Импорт';
  const existing = new Set(db.prepare('SELECT name FROM folders').all().map((folder) => folder.name));
  let nextName = baseName;
  let index = 2;
  while (existing.has(nextName)) {
    nextName = `${baseName} ${index}`;
    index += 1;
  }

  const nextOrder = db.prepare('SELECT COALESCE(MAX(sort_order), 0) + 1 AS value FROM folders WHERE id != 0').get().value;
  const result = db.prepare('INSERT INTO folders (name, icon, sort_order) VALUES (?, ?, ?)').run(nextName, 'folder', nextOrder);
  return db.prepare('SELECT id, name FROM folders WHERE id = ?').get(result.lastInsertRowid);
}

function insertImportedNote(folderId, title, content) {
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO notes (folder_id, title, content, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(folderId, String(title || '').trim() || 'Без названия', content, now, now);
}

function parseHtmlImport(content, filePath) {
  const folders = [];
  const folderRegex = /<section[^>]*class="[^"]*\bfolder\b[^"]*"[^>]*>([\s\S]*?)<\/section>/gi;
  let folderMatch;
  while ((folderMatch = folderRegex.exec(content))) {
    const folderHtml = folderMatch[1];
    const folderName = decodeHtmlText(extractTagContent(folderHtml, 'h1') || path.basename(filePath, path.extname(filePath)));
    const notes = [];
    const articleRegex = /<article[^>]*class="[^"]*\bnote\b[^"]*"[^>]*>([\s\S]*?)<\/article>/gi;
    let articleMatch;
    while ((articleMatch = articleRegex.exec(folderHtml))) {
      const articleHtml = articleMatch[1];
      const title = decodeHtmlText(extractTagContent(articleHtml, 'h2') || 'Без названия');
      notes.push({ title, content: extractNoteContent(articleHtml) });
    }
    folders.push({ name: folderName, notes });
  }

  if (folders.length) {
    return folders;
  }

  return [{
    name: path.basename(filePath, path.extname(filePath)),
    notes: [{ title: path.basename(filePath, path.extname(filePath)), content }]
  }];
}

function parseMarkdownImport(content, filePath) {
  const folders = [];
  let folder = null;
  let note = null;

  function ensureFolder(name) {
    if (!folder) {
      folder = { name: name || path.basename(filePath, path.extname(filePath)), notes: [] };
      folders.push(folder);
    }
  }

  function pushNote() {
    if (!note || !folder) {
      return;
    }

    const body = note.lines.join('\n').replace(/^Обновлено:.*\n?/i, '').trim();
    folder.notes.push({ title: note.title, content: textToHtmlContent(body) });
  }

  content.split(/\r?\n/).forEach((line) => {
    if (/^# (?!#)/.test(line)) {
      pushNote();
      folder = { name: line.replace(/^# /, '').trim() || 'Импорт', notes: [] };
      folders.push(folder);
      note = null;
      return;
    }

    if (/^## /.test(line)) {
      ensureFolder();
      pushNote();
      note = { title: line.replace(/^## /, '').trim() || 'Без названия', lines: [] };
      return;
    }

    if (note) {
      note.lines.push(line);
    }
  });
  pushNote();

  if (folders.length) {
    return folders;
  }

  return [{
    name: path.basename(filePath, path.extname(filePath)),
    notes: [{ title: path.basename(filePath, path.extname(filePath)), content: textToHtmlContent(content) }]
  }];
}

function parseTextImport(content, filePath) {
  const folderBlocks = content.split(/\n{3,}(?=[^\n]+\n=+\n)/);
  const folders = folderBlocks.map((block) => {
    const lines = block.split(/\r?\n/);
    const name = lines[0] && /^=+$/.test(lines[1] || '')
      ? lines[0].trim()
      : path.basename(filePath, path.extname(filePath));
    const body = lines[0] && /^=+$/.test(lines[1] || '')
      ? lines.slice(3).join('\n')
      : block;
    const notes = body.split(/\n\n---\n\n/).map((noteBlock) => {
      const noteLines = noteBlock.split(/\r?\n/);
      const title = noteLines.shift() || 'Без названия';
      if (/^Обновлено:/i.test(noteLines[0] || '')) {
        noteLines.shift();
      }
      return { title: title.trim() || 'Без названия', content: textToHtmlContent(noteLines.join('\n').trim()) };
    });
    return { name, notes };
  });

  return folders.length ? folders : [{
    name: path.basename(filePath, path.extname(filePath)),
    notes: [{ title: path.basename(filePath, path.extname(filePath)), content: textToHtmlContent(content) }]
  }];
}

function extractTagContent(html, tag) {
  const match = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i').exec(html);
  return match ? htmlToText(match[1]) : '';
}

function extractNoteContent(articleHtml) {
  const marker = /<div[^>]*class="[^"]*\bnote-content\b[^"]*"[^>]*>/i.exec(articleHtml);
  if (!marker) {
    return '';
  }

  const start = marker.index + marker[0].length;
  const end = articleHtml.lastIndexOf('</div>');
  return end > start ? articleHtml.slice(start, end).trim() : articleHtml.slice(start).trim();
}

function textToHtmlContent(text) {
  return escapeHtmlMain(text || '').replace(/\r?\n/g, '<br>');
}

function decodeHtmlText(value) {
  return String(value || '')
    .replace(/&#(\d+);/g, (match, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (match, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .trim();
}

function normalizeNoteIds(ids) {
  return [...new Set((Array.isArray(ids) ? ids : [ids])
    .map((id) => Number(id))
    .filter((id) => id > 0))];
}

function createAutomaticBackup() {
  const sourcePath = getDatabasePath();
  if (!fs.existsSync(sourcePath)) {
    return;
  }

  const backupsDir = getBackupsDirectory();
  fs.mkdirSync(backupsDir, { recursive: true });

  const date = new Date().toISOString().slice(0, 10);
  const backupPath = path.join(backupsDir, `notes-auto-${date}.sqlite`);
  if (!fs.existsSync(backupPath)) {
    if (db) {
      db.pragma('wal_checkpoint(TRUNCATE)');
    }
    fs.copyFileSync(sourcePath, backupPath);
  }

  pruneAutomaticBackups(backupsDir);
}

function pruneAutomaticBackups(backupsDir) {
  const backups = fs.readdirSync(backupsDir)
    .filter((file) => /^notes-auto-\d{4}-\d{2}-\d{2}\.sqlite$/.test(file))
    .map((file) => ({
      file,
      path: path.join(backupsDir, file),
      mtime: fs.statSync(path.join(backupsDir, file)).mtimeMs
    }))
    .sort((a, b) => b.mtime - a.mtime);

  backups.slice(maxAutoBackups).forEach((backup) => {
    fs.rmSync(backup.path, { force: true });
  });
}

app.whenReady().then(() => {
  initDatabase();
  createAutomaticBackup();
  Menu.setApplicationMenu(null);
  createWindow();
  createTray();

  app.on('activate', () => {
    showMainWindow();
  });
});

app.on('window-all-closed', () => {
  if (isQuitting && process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  isQuitting = true;
  if (db) {
    db.close();
  }
});

ipcMain.handle('folders:list', () => getFolders());
ipcMain.handle('folders:create', (event, payload) => createFolder(payload));
ipcMain.handle('folders:rename', (event, payload) => renameFolder(payload));
ipcMain.handle('folders:order', (event, ids) => updateFolderOrder(ids));
ipcMain.handle('folders:delete', (event, id) => deleteFolder(id));
ipcMain.handle('notes:list', (event, folderId) => getNotes(folderId));
ipcMain.handle('notes:search', (event, query) => searchNotes(query));
ipcMain.handle('notes:get', (event, id) => getNote(id));
ipcMain.handle('notes:create', (event, folderId) => createNote(folderId));
ipcMain.handle('notes:duplicate', (event, id) => duplicateNote(id));
ipcMain.handle('notes:update', (event, payload) => updateNote(payload));
ipcMain.handle('notes:pin', (event, payload) => setNotePinned(payload));
ipcMain.handle('notes:pin-many', (event, payload) => setNotesPinned(payload));
ipcMain.handle('notes:move', (event, payload) => moveNote(payload));
ipcMain.handle('notes:move-many', (event, payload) => moveNotes(payload));
ipcMain.handle('notes:delete', (event, id) => deleteNote(id));
ipcMain.handle('notes:delete-many', (event, ids) => deleteNotes(ids));
ipcMain.handle('deleted-notes:list', () => getDeletedNotes());
ipcMain.handle('deleted-notes:restore', (event, id) => restoreDeletedNote(id));
ipcMain.handle('deleted-notes:purge', (event, id) => purgeDeletedNote(id));
ipcMain.handle('deleted-notes:clear', () => clearDeletedNotes());
ipcMain.handle('links:open', (event, url) => openExternalLink(url));
ipcMain.handle('sqlite:export', (event) => exportSqliteDatabase(event));
ipcMain.handle('sqlite:import', (event) => importSqliteDatabase(event));
ipcMain.handle('export:choose-directory', (event) => chooseExportDirectory(event));
ipcMain.handle('export:all-notes', (event, payload) => exportAllNotes(payload));
ipcMain.handle('import:notes', (event) => importNotesFromFiles(event));

function openExternalLink(url) {
  const value = String(url || '').trim();
  if (!/^https?:\/\//i.test(value)) {
    throw new Error('Можно открывать только http/https ссылки');
  }

  return shell.openExternal(value);
}
