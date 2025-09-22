import { configureStore } from "@reduxjs/toolkit";
import contactsReducer from "./ContactsSlice";

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
  },
});

// Inferir os tipos do Redux
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
