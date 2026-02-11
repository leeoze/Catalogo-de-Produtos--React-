import { useEffect, useState } from 'react'
import ProdutoCard from '../components/ProdutoCard'
import ProdutoForm from '../components/ProdutoForm'

function Catalogo() {
  const [produtos, setProdutos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {
          id: 1,
          nome: 'Notebook Gamer',
          preco: 4500,
          descricao: 'Alto desempenho para jogos'
        },
        {
          id: 2,
          nome: 'Smartphone',
          preco: 2500,
          descricao: 'Câmera de alta resolução'
        }
      ])
      setLoading(false)
    }, 1500)
  }, [])

  function adicionarProduto(novoProduto) {
    setProdutos([...produtos, { ...novoProduto, id: Date.now() }])
  }

  return (
    <div className="container">
      <h1> Catálogo de Produtos</h1>

      <ProdutoForm onAddProduto={adicionarProduto} />

      {loading ? (
        <p>Carregando produtos...</p>
      ) : (
        <div className="grid">
          {produtos.map(produto => (
            <ProdutoCard
              key={produto.id}
              nome={produto.nome}
              preco={produto.preco}
              descricao={produto.descricao}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Catalogo
