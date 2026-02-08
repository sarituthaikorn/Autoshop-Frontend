    import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
    import axios from 'axios';
    import { type RootState } from './index';

    export interface resehistory {
        id: number;
        userId: number;
        carId: number;
        status: string;
        totalPrice: number;
        pickupAt: string;
        returnAt: string;
        createdAt: string;
    }

    interface ResehistoryState {
        resehistories: resehistory[];
        loading: boolean;
        error: string | null;
    }

    const initialState: ResehistoryState = {
        resehistories: [],
        loading: false,
        error: null,
    };

    const API_URL = 'http://localhost:3000/resehistory';

    export const fetchResehistories = createAsyncThunk('resehistory/fetchResehistories', async () => {
        const response = await axios.get<resehistory[]>(API_URL);
        return response.data;
    });

    export const addResehistory = createAsyncThunk('resehistory/addResehistory', async (newResehistory: {
        userId: number;
        carId: number;
        status: string;
        totalPrice: number;
        pickupAt: string | null;
        returnAt: string | null;
    }) => {
        const response = await axios.post<resehistory>(API_URL, newResehistory);
        return response.data;
    });

    export const updateResehistory = createAsyncThunk('resehistory/updateResehistory', async (updatedResehistory: resehistory) => {
        const response = await axios.put<resehistory>(`${API_URL}/${updatedResehistory.id}`, updatedResehistory);
        return response.data;
    });

    export const deleteResehistory = createAsyncThunk('resehistory/deleteResehistory', async (id: number) => {
        await axios.delete(`${API_URL}/${id}`);
        return id;
    });

    const resehistorySlice = createSlice({
        name: 'resehistory',
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(fetchResehistories.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(fetchResehistories.fulfilled, (state, action: PayloadAction<resehistory[]>) => {
                    state.loading = false;
                    state.resehistories = action.payload;
                })
                .addCase(fetchResehistories.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.error.message || 'Failed to fetch resehistories';
                })
                .addCase(addResehistory.fulfilled, (state, action: PayloadAction<resehistory>) => {
                    state.resehistories.push(action.payload);
                })
                .addCase(updateResehistory.fulfilled, (state, action: PayloadAction<resehistory>) => {
                    const index = state.resehistories.findIndex((r) => r.id === action.payload.id);
                    if (index !== -1) {
                        state.resehistories[index] = action.payload;
                    }
                })
                .addCase(deleteResehistory.fulfilled, (state, action: PayloadAction<number>) => {
                    state.resehistories = state.resehistories.filter((r) => r.id !== action.payload);
                });
        },
    });

    export const selectResehistories = (state: RootState) => state.resehistory.resehistories;
    export const selectResehistoryLoading = (state: RootState) => state.resehistory.loading;
    export const selectResehistoryError = (state: RootState) => state.resehistory.error;
    export default resehistorySlice.reducer;