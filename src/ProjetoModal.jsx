import { useEffect, useRef } from 'react'
import { useIdioma } from './useIdioma'

export default function ProjetoModal({ projeto, fechar }) {
  const dialog = useRef(null)
  const { en } = useIdioma()

  useEffect(() => {
    if (!projeto) return
    const elemento = dialog.current
    elemento.showModal()
    return () => elemento.close()
  }, [projeto])

  if (!projeto) return null
  return (
    <dialog ref={dialog} className="modal-conteudo" aria-labelledby="modal-titulo"
      onCancel={fechar} onClick={event => {
        const rect = dialog.current.getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) fechar()
      }}>
      <button className="modal-fechar" onClick={fechar} aria-label={en ? 'Close' : 'Fechar'}>×</button>
      <span>IK / {projeto.numero}</span>
      <h2 id="modal-titulo">{projeto.titulo}</h2>
      <p>{projeto.descricao}</p>
      <p className="modal-tecnologias">{projeto.tecnologias}</p>
      <a href={'https://github.com/IasminMaraKubis/' + projeto.repo} target="_blank" rel="noopener noreferrer">
        {en ? 'View code on GitHub' : 'Ver código no GitHub'} ↗
      </a>
    </dialog>
  )
}
