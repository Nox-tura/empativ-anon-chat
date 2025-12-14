import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';

export default function PostCard({ post, currentUserId, onDelete }) {
  const isOwner = currentUserId === post.user_id; // Cek kepemilikan 
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(post.content);

  const handleUpdate = async () => {
    const { error } = await supabase
      .from('posts')
      .update({ content })
      .eq('id', post.id);
    
    if (!error) setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm("Hapus cerita ini?")) { // Konfirmasi hapus [cite: 137]
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', post.id);
      
      if (!error) onDelete(post.id);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-sage-100 mb-4 transition-all hover:shadow-md">
      {isEditing ? (
        <div className="space-y-3">
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-3 border border-sage-300 rounded-lg focus:ring-2 focus:ring-sage-400 outline-none"
          />
          <div className="flex gap-2">
            <button onClick={handleUpdate} className="bg-sage-500 text-white px-3 py-1 rounded-md text-sm">Simpan</button>
            <button onClick={() => setIsEditing(false)} className="text-sage-600 px-3 py-1 text-sm">Batal</button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-sage-900 leading-relaxed whitespace-pre-wrap">{post.content}</p>
          <div className="mt-4 flex justify-between items-center text-xs text-sage-400">
            <span>{formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: id })}</span>
            
            {/* Tombol aksi hanya muncul jika user adalah pemilik  */}
            {isOwner && (
              <div className="flex gap-3">
                <button onClick={() => setIsEditing(true)} className="hover:text-sage-600 font-medium">Edit</button>
                <button onClick={handleDelete} className="hover:text-red-500 font-medium">Hapus</button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}