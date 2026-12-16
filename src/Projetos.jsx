import { useState } from 'react'
import { Link } from 'react-router-dom'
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
    <div className="vitrine__cabecalho"><div><span className="vitrine__tag">{en ? 'MY DIGITAL LAB / 001' : 'MEU LABORATÓRIO DIGITAL / 001'}</span><h2 id="vitrine-titulo">{en ? <>Always <em>building.</em></> : <>Em constante <em>construção.</em></>}</h2><p>{en ? 'Explore the projects and browse the code on GitHub.' : 'Explore os projetos e veja o código no GitHub.'}</p></div><div className="vitrine__contador"><strong>02</strong><span>{en ? 'projects' : 'projetos'}</span></div></div>
    <div className="vitrine__filtros" role="group" aria-label={en ? 'Filter projects' : 'Filtrar projetos'}>{categorias.map((nome,i) => <button key={nome} type="button" aria-pressed={filtro===nome} className={filtro===nome ? 'vitrine__filtro vitrine__filtro--ativo' : 'vitrine__filtro'} onClick={() => setFiltro(nome)}>{en ? ['All','Backend','Web'][i] : nome}</button>)}</div>
    <div className="vitrine__grade" aria-live="polite">{visiveis.map((projeto,i) => <button key={projeto.numero} type="button" className="vitrine__card" onClick={() => setProjetoAberto({ numero: projeto.numero, titulo: projeto.titulo[index], descricao: projeto.descricao[index], tecnologias: projeto.tecnologias, repo: projeto.repo, icone: projeto.icone })} style={{'--item':i}} aria-label={`${projeto.titulo[index]}: ${en ? 'Public' : 'Público'}`}><span className="vitrine__card-topo"><span>IK / {projeto.numero}</span><span className="vitrine__status"><i aria-hidden="true" />{en ? 'Public' : 'Público'}</span></span><span className="vitrine__simbolo" aria-hidden="true">{projeto.icone}</span><span className="vitrine__card-tipo">{projeto.tipo.toUpperCase()}</span><span className="vitrine__card-titulo">{projeto.titulo[index]}</span><span className="vitrine__card-frase">{projeto.frase[index]}</span><span className="vitrine__card-texto">{projeto.descricao[index]}</span><span className="vitrine__card-base"><span>{projeto.tecnologias}</span><span className="vitrine__seta" aria-hidden="true">↗</span></span></button>)}</div>
    <div className="vitrine__final"><div><span>{en ? 'NEXT IDEA' : 'PRÓXIMA IDEIA'}</span><h3>{en ? <>Maybe we can build something <em>together.</em></> : <>Talvez a gente crie algo <em>juntos.</em></>}</h3></div><Link to="/contato">{en ? 'Let’s talk' : 'Vamos conversar'} <span aria-hidden="true">↗</span></Link></div>
    <div className="vitrine__final vitrine__experiencia"><div><span>{en ? 'REAL-WORLD EXPERIENCE' : 'EXPERIÊNCIA REAL'}</span><h3>{en ? 'Beyond personal projects.' : 'Além dos projetos pessoais.'}</h3><p>{en ? 'Hands-on experience building payment API integrations, connecting real-estate listings between websites, developing responsive interfaces, and testing real solutions.' : 'Experiência prática programando integrações com APIs de pagamento, conectando anúncios de imóveis entre websites, desenvolvendo interfaces responsivas e testando soluções reais.'}</p></div></div>
    <ProjetoModal projeto={projetoAberto} fechar={() => setProjetoAberto(null)} />
  </section>
}
