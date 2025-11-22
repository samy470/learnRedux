import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    movies: [{ id: 1, title: "The Batman" }, { id: 2, title: "Batman Begins" }],
};

const movieSlice = createSlice({
    name: "movies",
    initialState, 
    reducers: {
        addMovie: (state, action) => {
            const newMovie = {id: state.movies.length + 1, title: action.payload};
            action.payload = newMovie;
            state.movies.push(action.payload);
        },
        deleteMovie: (state, action) => {
            state.movies = state.movies.filter(movie => movie.id !== action.payload);
        }
    },
})

export const { addMovie,deleteMovie } = movieSlice.actions;

export default movieSlice.reducer;