import type { Note } from '@/types/note';
import css from './NotePreview.module.css';

interface NotePreviewProps {
  note: Note;
  onClose: () => void;
}

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

export default function NotePreview({ note, onClose }: NotePreviewProps) {
  const date = note.updatedAt
    ? `Updated at: ${formatDate(note.updatedAt)}`
    : `Created at: ${formatDate(note.createdAt)}`;

  return (
    <div className={css.container}>
      <div className={css.item}>
        <button type="button" className={css.backBtn} onClick={onClose}>
          Back
        </button>
        <div className={css.header}>
          <h2>{note.title}</h2>
          <p className={css.tag}>{note.tag}</p>
        </div>
        <p className={css.content}>{note.content}</p>
        <p className={css.date}>{date}</p>
      </div>
    </div>
  );
}
