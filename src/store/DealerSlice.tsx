import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { type RootState } from './index'; 

export interface Dealer {
    id: number;
    DealerName: string;
    Location: string;
}

interface DealerState {
    dealers: Dealer[];
    loading: boolean;
    error: string | null;
}

const initialState: DealerState = {
    dealers: [],
    loading: false,
    error: null,
};

const API_URL = 'http://localhost:3000/dealer';

export const fetchDealers = createAsyncThunk('dealer/fetchDealers', async () => {
    const response = await axios.get<Dealer[]>(API_URL);
    return response.data;
});

export const addDealer = createAsyncThunk('dealer/addDealer', async (newDealer: {
    DealerName: string;
    Location: string;
}) => {
    const response = await axios.post<Dealer>(API_URL, newDealer);
    return response.data;
});

export const updateDealer = createAsyncThunk('dealer/updateDealer', async (updatedDealer: Dealer) => {
    const response = await axios.put<Dealer>(`${API_URL}/${updatedDealer.id}`, updatedDealer);
    return response.data;
});

export const deleteDealer = createAsyncThunk('dealer/deleteDealer', async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
});

const dealerSlice = createSlice({
    name: 'dealer',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDealers.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchDealers.fulfilled, (state, action: PayloadAction<Dealer[]>) => {
                state.loading = false;
                state.dealers = action.payload;
                state.error = null;
            })
            .addCase(fetchDealers.rejected, (state, action) => {
                state.loading = false;      
                state.error = action.error.message || 'Failed to fetch dealers';
            })
            .addCase(addDealer.fulfilled, (state, action: PayloadAction<Dealer>) => {
                state.dealers.push(action.payload);
            })
            .addCase(updateDealer.fulfilled, (state, action: PayloadAction<Dealer>) => {
                const index = state.dealers.findIndex(dealer => dealer.id === action.payload.id);
                if (index !== -1) {
                    state.dealers[index] = action.payload;
                }
            })
            .addCase(deleteDealer.fulfilled, (state, action: PayloadAction<number>) => {
                state.dealers = state.dealers.filter(dealer => dealer.id !== action.payload);
            });
    },
});

export default dealerSlice.reducer;
export const selectDealer = (state: RootState) => state.dealer.dealers;
export const selectDealerLoading = (state: RootState) => state.dealer.loading;
export const selectDealerError = (state: RootState) => state.dealer.error;