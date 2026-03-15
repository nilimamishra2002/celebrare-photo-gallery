export default function PhotoCard({ photo, isFav, toggleFav }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 overflow-hidden">
      <img
        src={`https://picsum.photos/id/${photo.id}/400/300`}
        alt={photo.author}
        className="w-full h-48 object-cover transition duration-300 hover:scale-105"
      />

      <div className="flex justify-between items-center p-3">
        <p className="text-sm font-medium">{photo.author}</p>

        <button
          onClick={() => toggleFav(photo.id)}
          className="text-xl hover:scale-125 transition"
        >
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}
