import { createSlice } from "@reduxjs/toolkit";
import { initialBooks } from "../../../utils/Mockdata";

const booksSlice = createSlice({
    name: 'books',
    initialState: { books: initialBooks, },

    reducers: {
        addBook: (state, action) => {
            state.books.push({ ...action.payload, id: state.books.length + 1 })
        }
    }
})

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;