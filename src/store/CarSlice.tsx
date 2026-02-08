import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { type RootState } from './index'; 

export interface car {
    id: number;
    model: string;
    brand: string;
    price: number;
    description: string;
    image: string;
}

interface CarState {
    cars: car[];
    loading: boolean;
    error: string | null;
}

const initialState: CarState = {
    cars: [],
    loading: false,
    error: null,
};

const API_URL = 'http://localhost:3000/car';

export const fetchCars = createAsyncThunk('car/fetchCars', async () => {
    const response = await axios.get<car[]>(API_URL);
    return response.data;
});

export const addCar = createAsyncThunk('car/addCar', async (newCar: {
    carname: string;
    model: string;
    brand: string;
    price: number;
    description: string;
    image: string;
}) => {
    const response = await axios.post<car>(API_URL, newCar);
    return response.data;
});

export const updateCar = createAsyncThunk('car/updateCar', async (updatedCar: car) => {
    const response = await axios.put<car>(`${API_URL}/${updatedCar.id}`, updatedCar);
    return response.data;
});

export const deleteCar = createAsyncThunk('car/deleteCar', async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
});
const carSlice = createSlice({
    name: 'car',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCars.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchCars.fulfilled, (state, action: PayloadAction<car[]>) => {
                state.loading = false;
                state.cars = action.payload;
                state.error = null;
            })
            .addCase(fetchCars.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch cars';
            })
            .addCase(addCar.fulfilled, (state, action: PayloadAction<car>) => {
                state.cars.push(action.payload);
            })
            .addCase(updateCar.fulfilled, (state, action: PayloadAction<car>) => {
                const index = state.cars.findIndex((car) => car.id === action.payload.id);
                if (index !== -1) {
                    state.cars[index] = action.payload;
                }
            })
            .addCase(deleteCar.fulfilled, (state, action: PayloadAction<number>) => {
                state.cars = state.cars.filter((car) => car.id !== action.payload);
            });
    },
});

export const selectCarError = (state: RootState) => state.car.error;
export const selectCars = (state: RootState) => state.car.cars;
export const selectCarLoading = (state: RootState) => state.car.loading; 
export default carSlice.reducer;