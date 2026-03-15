import { useState, useReducer, useCallback, useMemo } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";
import { favouritesReducer, initialState } from "../reducer/favouritesReducer";

export default function Gallery() {
  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");
  const [favourites, dispatch] = useReducer(favouritesReducer, initialState);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  const toggleFav = (id) => {
    if (favourites.includes(id)) {
      dispatch({ type: "REMOVE_FAV", payload: id });
    } else {
      dispatch({ type: "ADD_FAV", payload: id });
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <input
        type="text"
        placeholder="Search by author..."
        onChange={handleSearch}
        className="border p-2 mb-4 w-full"
      />

      <div className="grid gap-4
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-4">

        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFav={favourites.includes(photo.id)}
            toggleFav={toggleFav}
          />
        ))}

      </div>
    </div>
  );
}