// ? src/components/NoteInput
import React from 'react'
import { useInput } from '../hooks'; 

const NoteInput = ({ addNote }) => {
  const [title, onTitleChangeHandler] = useInput('');
  const [body, onBodyChangeHandler] = useInput('');

  const onSubmitEventHandler = (e) => {
    e.preventDefault();
    
    addNote({title, body});
  };

  return (
    <form className="add-new-page__input" onSubmit={onSubmitEventHandler}>
      <h2>Tambah Catatan Baru</h2>
      
      <input className='add-new-page__input__title'
        type="text" 
        placeholder="Ini adalah judul ..." 
        value={title}
        onChange={onTitleChangeHandler}
        required 
      />
      
      <textarea 
        className='add-new-page__input__body'
        placeholder="Tuliskan catatanmu di sini ..." 
        value={body}
        onChange={onBodyChangeHandler}
        required 
      />
      
      <div className="add-new-page__action">
        <button className='action' type="submit">+</button>
      </div>
    </form>
  );
};

export default NoteInput;