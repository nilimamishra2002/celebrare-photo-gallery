export default function PhotoCard({ photo, isFav, toggleFav }) {
  return (
    <div className="bg-white rounded-lg shadow p-2">
      <img
  src={`https://picsum.photos/id/${photo.id}/400/300`}
  alt={photo.author}
  className="w-full h-48 object-cover rounded"
/>

      <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-2">
        <p className="text-sm">{photo.author}</p>

        <button onClick={() => toggleFav(photo.id)}>
          {isFav ? "❤️" : "🤍"}
        </button>
        <button
  className="text-xl hover:scale-110 transition"
  onClick={() => toggleFav(photo.id)}
></button>
      </div>
    </div>
  );
}