import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { setAuthHeader } from '../api/api';

// ---------- Auth Slice ----------
export const login = createAsyncThunk('auth/login', async (creds, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/auth/login', creds);
        setAuthHeader(data.token);
        return data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const register = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/auth/register', payload);
        setAuthHeader(data.token);
        return data;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState: { user: null, token: null, status: 'idle', error: null },
    reducers: {
        logout(state) {
            state.user = null;
            state.token = null;
            setAuthHeader(null);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (s) => (s.status = 'loading'))
            .addCase(login.fulfilled, (s, a) => {
                s.status = 'succeeded';
                s.user = a.payload.user;
                s.token = a.payload.token;
            })
            .addCase(login.rejected, (s, a) => {
                s.status = 'failed';
                s.error = a.payload;
            })
            .addCase(register.pending, (s) => (s.status = 'loading'))
            .addCase(register.fulfilled, (s, a) => {
                s.status = 'succeeded';
                s.user = a.payload.user;
                s.token = a.payload.token;
            })
            .addCase(register.rejected, (s, a) => {
                s.status = 'failed';
                s.error = a.payload;
            });
    },
});

export const { logout } = authSlice.actions;

// ---------- Products Slice ----------
export const fetchProducts = createAsyncThunk('products/fetchAll', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/products');
        return data.products;
    } catch (err) {
        return rejectWithValue(err.response?.data?.message || err.message);
    }
});

export const createProduct = createAsyncThunk(
    'products/create',
    async ({ formData }, { rejectWithValue }) => {
        try {
            const { data } = await api.post('/products', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            return data.product;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);

const productsSlice = createSlice({
    name: 'products',
    initialState: { list: [], status: 'idle', error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (s) => (s.status = 'loading'))
            .addCase(fetchProducts.fulfilled, (s, a) => {
                s.status = 'succeeded';
                s.list = a.payload;
            })
            .addCase(fetchProducts.rejected, (s, a) => {
                s.status = 'failed';
                s.error = a.payload;
            })
            .addCase(createProduct.fulfilled, (s, a) => {
                s.list.unshift(a.payload);
            });
    },
});

export const store = configureStore({
    reducer: {
        auth: authSlice.reducer,
        products: productsSlice.reducer,
    },
});
