import { useState } from "react";

export default function FavoriteColor() {

    let [cor, setCor] = useState('blue');


    function alterarCor() {
        if(cor=='blue'){
            setCor('red');
        }
        else{
            setCor('blue');
        }
            
    }

    return (
        <button style={{backgroundColor: cor, color:'white'}}
            onClick={alterarCor}>
            {cor}
        </button>

    )

}