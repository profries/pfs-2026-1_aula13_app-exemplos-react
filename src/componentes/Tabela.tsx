import lista from "../data/produtos.json";
import "./Tabela.css";


export default function Tabela(){
    return(
        <table id="produtos">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NOME</th>
                    <th>PREÇO</th>
                </tr>
            </thead>
            <tbody>
                { lista.map (produto => 
                <tr key={produto.id}>
                    <td>{produto.id}</td>
                    <td>{produto.nome}</td>
                    <td>{produto.preco}</td>
                </tr>
            )}
            </tbody>
        </table>

    )

}