import { useReadingList } from '../context/ReadingListContext.jsx'

export default function ReadingListButton({ book }) {
  const { addBook, removeBook, isInList } = useReadingList()
  const saved = isInList(book.id)

  function handleClick() {
    if (saved) {
      removeBook(book.id)
    } else {
      addBook({
        id: book.id,
        title: book.title,
        author: book.author,
        genre: book.genre.name,
      })
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      className={`mt-8 rounded-full border px-6 py-3 text-sm font-medium transition ${
        saved
          ? 'border-forest bg-forest-tint text-forest-deep hover:border-brick hover:text-brick'
          : 'border-forest bg-forest text-paper hover:bg-forest-deep'
      }`}
    >
      {saved ? 'Remove from reading list' : 'Add to reading list'}
    </button>
  )
}