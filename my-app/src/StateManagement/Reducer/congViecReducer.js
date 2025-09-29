import {THEM,XOA}from "../Action/actionType"
export const congViecInitial = { listCongViec:[]};
export function congViecReducer (state,action) {
    switch (action.type) {
        case THEM:
            return {...state, listCongViec: [...state.listCongViec, action.payload]};
        case XOA:
            return {...state, listCongViec: state.listCongViec.filter(item =>item.id !== action.payload.id)};
        default:
            return state;
    }
}