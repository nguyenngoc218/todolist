import {THEM,XOA} from "./actionType";

export const themcongviec = (text) => ({
    type:THEM,
    payload: {
        id: Date.now(),
        text: text,
    },
});

export const xoacongviec = (id) => ({
    type: XOA,
    payload: {id:id,},
  });