import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { type RootState } from './index';

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: number;
    username: string;
    password: string;
    rank: string;
}

interface UserState {
    users: User[];
    loading: boolean;
    error: string | null;
    currentUser: User | null;
}

const initialState: UserState = {
    users: [],
    loading: false,
    error: null,
    currentUser: null,
};

const API_URL = 'http://localhost:3000/user';

export const fetchUsers = createAsyncThunk('user/fetchUsers', async () => {
    const response = await axios.get<User[]>(API_URL);
    return response.data;
});

export const addUser = createAsyncThunk('user/addUser', async (newUser: {
    firstName: string;
    lastName: string;
    email: string;
    phone: number;
    password: string;
    rank: string;
}) => {
    const response = await axios.post<User>(API_URL, newUser);
    return response.data;
});

export const updateUser = createAsyncThunk('user/updateUser', async (updatedUser: User) => {
    const response = await axios.put<User>(`${API_URL}/${updatedUser.id}`, updatedUser);
    return response.data;
});

export const deleteUser = createAsyncThunk('user/deleteUser', async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
});

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setCurrentUser: (state, action: PayloadAction<User | null>) => {
            state.currentUser = action.payload;
        },
        clearCurrentUser: (state) => {
            state.currentUser = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
                state.loading = false;
                state.users = action.payload;
                state.error = null;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch users';
            })
            .addCase(addUser.fulfilled, (state, action: PayloadAction<User>) => {
                state.users.push(action.payload);
            })
            .addCase(updateUser.fulfilled, (state, action: PayloadAction<User>) => {
                const index = state.users.findIndex(user => user.id === action.payload.id);
                if (index !== -1) {
                    state.users[index] = action.payload;
                }
            })
            .addCase(deleteUser.fulfilled, (state, action: PayloadAction<number>) => {
                state.users = state.users.filter(user => user.id !== action.payload);
            });
    },
});

export const selectUsers = (state: RootState) => state.user.users;
export const selectUserLoading = (state: RootState) => state.user.loading;
export const selectUserError = (state: RootState) => state.user.error;
export const selectCurrentUser = (state: RootState) => state.user.currentUser;

export const { setCurrentUser, clearCurrentUser } = userSlice.actions;

export default userSlice.reducer;