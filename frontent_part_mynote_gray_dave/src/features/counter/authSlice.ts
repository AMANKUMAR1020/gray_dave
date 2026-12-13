import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface AuthState {
    auth:string | "autherrise by server";
    username:string;
    email:string;
    role: "admin" | "user" | "other";
    token:string;
}

const initialState: AuthState = {
    auth : "autherrise by server",
    username : "aman",
    email : "",
    role: "user",
    token : ""
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredential: (state, action: PayloadAction<AuthState>) => {
        state.auth = action.payload.auth,
        state.username = action.payload.username,
        state.email = action.payload.email,
        state.role = action.payload.role,
        state.token = action.payload.token
    },
    getCredential: (state) => {
        state.email = state.email;
        state.username = state.username;
        state.role = state.role;
    },
    logout: (state) => {
        state.auth = "",
        state.username = "",
        state.email = "",
        state.role = "other",
        state.token = ""
    },
  },
})

export const { setCredential, getCredential,logout } = authSlice.actions

export default authSlice.reducer