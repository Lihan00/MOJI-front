import user from './user';
import chat from './chat';
import { combineReducers } from 'redux';
import storage from "redux-persist/lib/storage"
import {persistReducer} from "redux-persist";

const persistConfig = {
  key: "root",
  storage,
  // user, chat 2 개의 reducer 중에서 user reducer만 localStorage에 저장.
  whitelist: ["user"]
};

export const rootReducer = combineReducers({ user, chat });

export default persistReducer(persistConfig, rootReducer);
