import { useState } from "react";
import { useDispatch } from "react-redux";
import { addMovie } from "../redux/movieSlice";

export const MovieInput = () => {
    const [newMovie, setNewMovie] = useState("");

    const dispatch = useDispatch();
    const handleAddMovie = () => {
        if (newMovie.trim() === "") return;
        if (newMovie) {
            dispatch(addMovie(newMovie));
            setNewMovie("");
        }
    }

    return (
        <>
        <input onChange={(e) => setNewMovie(e.target.value)} value={newMovie} />
        <button onClick={handleAddMovie}>Add Movie</button>
        </>
    );
}