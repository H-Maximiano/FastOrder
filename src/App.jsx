import { useState } from 'react';
import {Linha,Image,ButtonCardapio,Menu,DivMenu,Imgtrash} from './styled';
import lanche from './laches';
import trash from './assets/trash.svg'


 
 

export function App() {
  
  let [category,setCategory] = useState('hamburguer')
 let [pedidos,setPedidos] = useState([])

 function filterCategory (category,list){
   

   
    
 }
 
 function addPedido(item) {
  
  const itemExiste = pedidos.find(p => p.name === item.name);

  if (itemExiste) {
    
    const listaAtualizada = pedidos.map(p => {
      if (p.name === item.name) {
        return { ...p, quant: p.quant + 1 };
      }
      return p;
    });

    setPedidos(listaAtualizada);
  } else {
    
    setPedidos([...pedidos, { ...item, quant: 1 }]);
  }
}

  function excluir (index){
    let listaAtualizada = pedidos.filter((item, posicaoAtual)=>{
      return posicaoAtual !== index;
      
    })
   setPedidos(listaAtualizada)
    
    console.log(index)
  }

  function diminuirQuantidade(itemClicado) {
  
  if (itemClicado.quant > 1) {
    const listaAtualizada = pedidos.map((p) => {
      if (p.name === itemClicado.name) {
        return { ...p, quant: p.quant - 1 };
      }
      return p;
    });
    
    setPedidos(listaAtualizada);
  } else {

    const listaLimpa = pedidos.filter((p) => p.name !== itemClicado.name);
    setPedidos(listaLimpa);
  }
}

const total = pedidos.reduce((acumulador, item) => acumulador + Number(item.value*item.quant), 0);

const formatarMoeda = (valor) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL' 
  }).format(valor);
};  

function enviarPedidoWhatsApp() {
  // 1. Iniciamos a mensagem com uma saudação amigável
  let mensagem = "Olá! Gostaria de fazer o seguinte pedido:\n\n";

  // 2. Percorremos a lista de pedidos para montar os itens
  pedidos.forEach((item) => {
    // Usamos \n para quebrar a linha após cada lanche
    mensagem += `${item.quant}x ${item.name} - ${formatarMoeda(Number(item.value) * item.quant)}\n`;
  });

  // 3. Adicionamos o total no final da mensagem
  mensagem += `\n*Total do pedido: ${formatarMoeda(total)}*`;

  // 4. Codificamos a mensagem
  // A internet não entende espaços e quebras de linha (\n) em um link. 
  // Essa função nativa do JS traduz o texto para um formato de link seguro.
  const mensagemCodificada = encodeURIComponent(mensagem);

  // 5. Definimos o número do WhatsApp (Código do país + DDD + Número)
  // Exemplo: 55 (Brasil) + Seu DDD + Seu número
  const telefone = "5522992831689"; 

  // 6. Montamos a URL oficial do WhatsApp e mandamos o navegador abrir
  const url = `https://wa.me/${telefone}?text=${mensagemCodificada}`;
  window.open(url, "_blank"); // O "_blank" faz abrir em uma nova aba!
}

return (
    <>
    
    <DivMenu>
    <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          name="Categoria"
          id="Categoria"
        >
          <option value="hamburguer">hamburguer</option>
          <option value="pizza">Pizza</option>
          <option value="açai">Açai</option>
          <option value="hot-dog">Hot-Dog</option>
        </select>
    <Menu>
      

      {lanche
            .filter((item) => item.type === category.toLowerCase())
            .map((item, index) => {
              return (
                <ButtonCardapio key={index} onClick={() => addPedido(item)}>
                  <Image src={item.img} alt="" />
                  {item.name}
                </ButtonCardapio>
              );
            })}
    </Menu>
    </DivMenu>
    <ul>
  
  {pedidos.length === 0 ? (
    
    <p style={{ textAlign: 'center', color: '#fbf8f8', padding: '20px' }}>
      🛒 Seu carrinho está vazio. Que tal escolher um lanche?
    </p>

  ) : (


    pedidos.map((item, index) => {
      return (
        <Linha key={index}>
          <div className="info">
            <Image src={item.img} alt="" />
            <p>{item.quant}x {item.name}</p>
          </div>
          <p className="preco">{formatarMoeda(Number(item.value) * item.quant)}</p>
          
          <div style={{ display: 'flex', gap: '5px' }}>
            <button onClick={() => diminuirQuantidade(item)}>-</button>
            <button onClick={() => addPedido(item)}>+</button>
            <Imgtrash src={trash} onClick={() => excluir(index)}/>
          </div>
        </Linha>
      );
    })
    
  )}

 
  {pedidos.length > 0 && (
    <h1>Total: {formatarMoeda(total)}</h1>
  )}
</ul>
{pedidos.length > 0 && (
  <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
    <h1>Total: {formatarMoeda(total)}</h1>
    
    <button 
      onClick={enviarPedidoWhatsApp}
      style={{
        backgroundColor: '#25D366', // Cor oficial do WhatsApp
        color: 'white',
        padding: '15px',
        border: 'none',
        borderRadius: '8px',
        fontSize: '18px',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}
    >
      Enviar Pedido 📱
    </button>
  </div>
)}
     
    </>
    
  );
}

export default App