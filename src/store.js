import { appReducer, initialState } from "./reduser"
import { createStore } from "redux"

export const store = createStore(appReducer, initialState)