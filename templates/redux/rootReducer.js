import { combineReducers } from '@reduxjs/toolkit';
import exampleReducer from './features/exampleSlice';

export default combineReducers({
  example: exampleReducer,
});
