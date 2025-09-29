import {createContext, useContext, useReducer} from "react";
import { congViecReducer } from "../Reducer/congViecReducer";
import { combineReducers } from "../Reducer/combineReducers";

const rootReducer = combineReducers({
    congViec : congViecReducer,
});
const initialState = {
    congViec: {listCongViec:[]},
};
const StoreContext = createContext(null);
export function StoreProvider({children}) {
    const [state,dispatch] =useReducer(rootReducer,initialState);
    return (
        <StoreContext.Provider value={{state,dispatch}}>
            {children}
        </StoreContext.Provider>
    );
}

export function useStore (){
    return useContext(StoreContext);
}