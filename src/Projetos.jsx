import { useState } from 'react'
import { useIdioma } from './useIdioma'
import ProjetoModal from './ProjetoModal'
import './Projetos.css'

const projetos = [
  {
    numero: '01', tipo: 'Backend', titulo: ['Baozi Store', 'Baozi Store'],
    descricao: ['Uma API para gerenciar clientes, produtos e pedidos de uma loja. Usei Spring Data JPA para acessar o banco H2 e escrevi testes para a API.', 'A store API for managing customers, products and orders. I used Spring Data JPA to access the H2 database and wrote API tests.'],
    frase: ['Do cadastro ao pedido.', 'From sign-up to checkout.'],
    tecnologias: 'Java 17 · Spring Boot · JPA · H2', icone: '⌘', repo: 'baozi-store-projeto'
  },
  {
    numero: '02', tipo: 'Web', titulo: ['Portfólio interativo', 'Interactive portfolio'],
    descricao: ['O site que você está explorando. A interface combina uma personagem animada, navegação por páginas, apresentação por voz e conteúdo em português e inglês.', 'The site you’re exploring. It combines an animated character, page navigation, a spoken introduction and content in English and Portuguese.'],
    frase: ['Duas línguas, uma experiência.', 'Two languages, one experience.'],
    tecnologias: 'React · Vite · CSS', icone: '◇', repo: 'iasmin-kubis-portfolio'
  }
]
export default function Projetos() {
  const { en } = useIdioma()
  const [filtro, setFiltro] = useState('Todos')
  const [projetoAberto, setProjetoAberto] = useState(null)
  const index = en ? 1 : 0
  const categorias = ['Todos','Backend','Web']
  const visiveis = filtro === 'Todos' ? projetos : projetos.filter(item => item.tipo === filtro)
  return <section className="vitrine" aria-labelledby="vitrine-titulo" id="projetos">
    <section className="entregas" aria-labelledby="entregas-titulo">
      <span className="vitrine__tag">{en ? 'SOBIESKI · SINCE 2023' : 'SOBIESKI · DESDE 2023'}</span>
      <h2 id="entregas-titulo">{en ? 'Real estate and automotive marketplaces' : 'Marketplaces de imóveis e veículos'}</h2>
      {[
        [en ? 'Web and mobile' : 'Web e mobile', en ? 'I developed marketplace websites and their mobile versions for Brazilian and international markets, adapting listings for smaller screens.' : 'Desenvolvi os sites e as versões mobile para os mercados nacional e internacional, adaptando a exibição dos anúncios para telas menores.'],
        [en ? 'Listing integration' : 'Integração de anúncios', en ? 'I connected real estate websites so a listing created on one platform could appear on another without a second entry.' : 'Conectei sites imobiliários para que um anúncio cadastrado em uma plataforma aparecesse em outra sem precisar de um novo cadastro.'],
        [en ? 'Payments and testing' : 'Pagamentos e testes', en ? 'I integrated payment services via REST APIs and tested how the systems handled responses.' : 'Integrei serviços de pagamento por APIs REST e testei como os sistemas tratavam as respostas recebidas.']
      ].map(([titulo, texto]) => <div key={titulo}><h3>{titulo}</h3><p>{texto}</p></div>)}
    </section>
    <div className="vitrine__cabecalho"><div>
      <span className="vitrine__tag">GITHUB</span>
      <h2 id="vitrine-titulo">{en ? 'Personal projects' : 'Projetos pessoais'}</h2>
      <p>{en ? 'Select a project to see its details and source code.' : 'Selecione um projeto para ver os detalhes e acessar o código.'}</p>
    </div></div>
    <div className="vitrine__filtros" role="group" aria-label={en ? 'Filter projects' : 'Filtrar projetos'}>{categorias.map((nome,i) => <button key={nome} type="button" aria-pressed={filtro===nome} className={filtro===nome ? 'vitrine__filtro vitrine__filtro--ativo' : 'vitrine__filtro'} onClick={() => setFiltro(nome)}>{en ? ['All','Backend','Web'][i] : nome}</button>)}</div>
    <div className="vitrine__grade" aria-live="polite">{visiveis.map((projeto,i) => <button key={projeto.numero} type="button" className="vitrine__card" onClick={() => setProjetoAberto({ numero: projeto.numero, titulo: projeto.titulo[index], descricao: projeto.descricao[index], tecnologias: projeto.tecnologias, repo: projeto.repo, icone: projeto.icone })} style={{'--item':i}} aria-label={`${projeto.titulo[index]}: ${en ? 'Public' : 'Público'}`}><span className="vitrine__card-topo"><span>IK / {projeto.numero}</span><span className="vitrine__status"><i aria-hidden="true" />{en ? 'Public' : 'Público'}</span></span><span className="vitrine__simbolo" aria-hidden="true">{projeto.icone}</span><span className="vitrine__card-tipo">{projeto.tipo.toUpperCase()}</span><span className="vitrine__card-titulo">{projeto.titulo[index]}</span><span className="vitrine__card-frase">{projeto.frase[index]}</span><span className="vitrine__card-texto">{projeto.descricao[index]}</span><span className="vitrine__card-base"><span>{projeto.tecnologias}</span><span className="vitrine__seta" aria-hidden="true">↗</span></span></button>)}</div>


    <ProjetoModal projeto={projetoAberto} fechar={() => setProjetoAberto(null)} />
  </section>
}
