import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  honey: JSON.parse(localStorage.getItem("honey")) || [],
  totalAmount: 0,
};



const Slice=createSlice({
    name:"cart",
    initialState:initialState,
    reducers:{
        addtocart:(state,action)=>{
            const mass=action.payload
            const out=state.honey.find(i=>i.id===mass.id)
            if(out){
                out.quantity +=1
            }else{
                state.honey.push({...mass,quantity:1})
            }
             localStorage.setItem("honey", JSON.stringify(state.honey));
        },
        removefromcart:(state,action)=>{
            state.honey=state.honey.filter(i=>i.id!==action.payload)
            localStorage.setItem("honey", JSON.stringify(state.honey));
        },
        updatequantity:(state,action)=>{
            const {id,value}=action.payload
            const mass=state.honey.find(i=>i.id===id)
            if(mass){
                mass.quantity +=value
            }
            if(mass.quantity<1){
                mass.quantity=1
            }
          localStorage.setItem("honey", JSON.stringify(state.honey));
        },
        calculatetotal:(state)=>{
            state.totalamount=state.honey.reduce(
                (sum,mass)=>sum+mass.price*mass.quantity,0
            )
        }
    }

});
export const{addtocart,removefromcart,updatequantity,calculatetotal}=Slice.actions;
export default Slice.reducer;