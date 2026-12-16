import {create} from 'zustand';
export const useShopStore=create((set)=>({
 cart:[],favorites:[],cartOpen:false,
 add:(item)=>set(s=>({cart:s.cart.some(x=>x.id===item.id)?s.cart.map(x=>x.id===item.id?{...x,qty:x.qty+1}:x):[...s.cart,{...item,qty:1}]})),
 remove:(id)=>set(s=>({cart:s.cart.filter(x=>x.id!==id)})),
 qty:(id,n)=>set(s=>({cart:n<1?s.cart.filter(x=>x.id!==id):s.cart.map(x=>x.id===id?{...x,qty:n}:x)})),
 favorite:(id)=>set(s=>({favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[...s.favorites,id]})),
 toggleCart:(v)=>set({cartOpen:v})
}));