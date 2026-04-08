import React, { useState, useEffect } from 'react';
// Import useParams untuk menangkap ID dari URL
import { useParams, Link } from 'react-router-dom';
// Import fungsi getNote dari API
import { getNote } from '../utils/network-data';

const DetailPage = () => {
  const {id} = useParams();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetailNote = async () => {
      setLoading(true);
      
      const {data} = await getNote(id);

      setNote(data);

      setLoading(false);
    };

    fetchDetailNote();
  }, [id]); 

  if (loading) {
    return <section className="detail-page"><p>Memuat detail catatan...</p></section>;
  }

  if (!note) {
    return <section className="detail-page"><p>Catatan tidak ditemukan!</p></section>;
  };

  return (
    <section className="detail-page">
      <Link to="/" className="back-button">⬅ Kembali ke Beranda</Link>
      
      <h2 className="detail-page__title">{note.title}</h2>
      <p className="detail-page__createdAt">{new Date(note.createdAt).toLocaleDateString()}</p>
      <div className="detail-page__body">{note.body}</div>
    </section>
  );
};

export default DetailPage;