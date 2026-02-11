import { useState } from 'react'

function ProdutoForm({ onAddProduto }) {
  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [descricao, setDescricao] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!nome || !preco || !descricao) return

    onAddProduto({
      nome,
      preco,
      descricao
    })

    setNome('')
    setPreco('')
    setDescricao('')
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Nome do produto"
        value={nome}
        onChange={e => setNome(e.target.value)}
      />

      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={e => setPreco(e.target.value)}
      />

      <textarea
        placeholder="Descrição"
        value={descricao}
        onChange={e => setDescricao(e.target.value)}
      />

      <button type="submit">Adicionar Produto</button>
    </form>
  )
}

export default ProdutoForm
