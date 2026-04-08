// ? src/pages/HomePage
import React, { useState, useEffect } from 'react';
import { getActiveNotes, addNote, deleteNote  } from '../utils/network-data';
import { Link } from 'react-router';

import { NoteInput } from '../components';

function HomePage() {
  const [notes, setNotes] = useState([]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      
      const { data } = await getActiveNotes()

      setNotes(data);

      setLoading(false);
    };

    fetchNotes();
  }, []); 
  
  const onAddNoteHandler = async ({ title, body }) => {
    // 1. Tembak API untuk membuat catatan
    const { error } = await addNote({ title, body });
    
    // 2. Jika sukses (tidak error), kita ambil ulang data terbaru dari server!
    if (!error) {
      setLoading(true);

      const { data } = await getActiveNotes();

      setNotes(data);

      setLoading(false);
    }
  };

  // Fungsi untuk Menghapus Catatan
  const onDeleteHandler = async (id) => {
    const { error } = await deleteNote(id);

    if (!error) {
      setLoading(true);

      const { data } = await getActiveNotes();

      setNotes(data);

      setLoading(false);
    };
  };

  if (loading) {
    return (
      <section className="homepage">
        <h2>Daftar Catatan Aktif</h2>
        <p>Sabar coy sedang memuat catatan...</p>
      </section>
    );
  };

  return (
    <section className="homepage">
      <NoteInput addNote={onAddNoteHandler} />
      
      <h2>Daftar Catatan Aktif</h2>
      
      {notes.length === 0 ? (
        <p className="notes-list-empty">Tidak ada catatan.</p>
      ) : (
        <div className="notes-list">
          {notes.map(note => (
            <article key={note.id} className='note-item'>
              <h3 className="note-item__title">
                <Link to={`/notes/${note.id}`}>{note.title}</Link>
              </h3>
              <p className="note-item__createdAt">{new Date(note.createdAt).toLocaleDateString()}</p>
              <p className="note-item__body">{note.body}</p>
              <button className="note-item__delete-button" onClick={() => onDeleteHandler(note.id)}>Hapus</button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default HomePage;
