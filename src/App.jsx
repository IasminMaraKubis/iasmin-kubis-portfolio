import Abertura360 from './Abertura360'
import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { IdiomaProvider } from './Idioma'
import { useIdioma } from './useIdioma'
import Projetos from './Projetos'
import SobreMim from './SobreMim'
import Contato from './Contato'
import './App.css'
import './Cinematic.css'

const textos = {
  pt: {
    menu: ['Início', 'Sobre mim', 'Projetos', 'Contato'], menuLabel: 'Abrir menu', home: 'Início',
    welcome: 'Bem-vindo ao meu estúdio digital.',
    falas: ['Que bom ter você por aqui!', 'Sou desenvolvedora de software e estudo Engenharia de Software.', 'Já trabalhei com integrações de APIs e interfaces responsivas.', 'Conheça meus projetos!'],
    projects: 'Ver meus projetos', contact: 'Falar comigo', explore: 'Explore meu universo',
    heroEyebrow: 'OLÁ, EU SOU', heroRole: 'Desenvolvedora de Software', heroStatement: 'Transformo ideias em experiências digitais com identidade.', heroTech: 'Java · Spring Boot · APIs · Desenvolvimento Web', heroMobileTitle: 'Código, criatividade e personalidade.',
    projectsHint: 'Conheça meus projetos.', contactHint: 'Vamos conversar.',
    sobreTop: '01 / QUEM SOU', sobreTitle: ['Além do ', 'código.'], sobreDesc: 'Desenvolvimento, criatividade e experiência com soluções utilizadas por clientes.',
    projetosTop: '02 / O QUE CRIO', projetosTitle: ['Ideias em ', 'movimento.'], projetosDesc: 'Integrações reais, interfaces web e projetos em evolução.',
    contatoTop: '03 / VAMOS CONVERSAR', contatoTitle: ['O próximo projeto ', 'pode começar aqui.'], contatoDesc: 'Adoro conhecer pessoas, trocar ideias e criar novas possibilidades.',
    next: 'Próxima parada', nextProjects: 'Conheça meus projetos', backLabel: 'Voltar ao começo', back: 'Meu universo digital',
    brand: 'IASMIN · INTERATIVA ✦', react: 'Interagir com Iasmin',
    versoes: {
      sobre: ['Muito além do código', 'Curiosidade é o que me move. Explore minhas tecnologias.', 'Aqui você conhece um pouco mais sobre minha trajetória.'],
      projetos: ['Cada ideia tem uma história', 'Escolha um projeto para descobrir o que estou construindo. 🚀', 'Encontrou algo interessante? Vamos conversar! 💻'],
      contato: ['Uma conversa pode criar algo incrível', 'Tem uma ideia? Quero ouvir você.', 'Gosto de transformar ideias em projetos.']
    },
    talk: 'Conversar', backStart: 'Voltar ao início', notFound: 'Página não encontrada.',
    toast: {
      '/sobre': ['Conheça minha experiência e trajetória.', '/projetos', 'Ver projetos →'],
      '/projetos': ['Abra um projeto para ver o código no GitHub.', '/contato', 'Vamos conversar →'],
      '/contato': ['Vamos conversar sobre tecnologia e oportunidades.', '/', 'Voltar ao início ↑']
    }
  },
  en: {
    menu: ['Home', 'About', 'Projects', 'Contact'], menuLabel: 'Open menu', home: 'Home',
    welcome: 'Welcome to my digital studio.',
    falas: ['Glad you are here!', 'I am a software developer studying Software Engineering.', 'I have worked with API integrations and responsive interfaces.', 'Take a look at my projects!'],
    projects: 'View my projects', contact: 'Get in touch', explore: 'Explore my universe',
    heroEyebrow: 'HI, I’M', heroRole: 'Software Developer', heroStatement: 'I turn ideas into distinctive digital experiences.', heroTech: 'Java · Spring Boot · APIs · Web Development', heroMobileTitle: 'Code, creativity and personality.',
    projectsHint: 'Explore my projects.', contactHint: 'Let’s talk.',
    sobreTop: '01 / ABOUT ME', sobreTitle: ['Beyond the ', 'code.'], sobreDesc: 'Development, creativity, and hands-on experience with real-world web solutions.',
    projetosTop: '02 / WHAT I BUILD', projetosTitle: ['Ideas in ', 'motion.'], projetosDesc: 'Real-world integrations, web interfaces, and projects in progress.',
    contatoTop: '03 / LET’S TALK', contatoTitle: ['The next project ', 'could start here.'], contatoDesc: 'I love meeting people, exchanging ideas, and building new possibilities.',
    next: 'Up next', nextProjects: 'Explore my projects', backLabel: 'Back to the beginning', back: 'My digital universe',
    brand: 'IASMIN · INTERACTIVE ✦', react: 'Interact with Iasmin',
    versoes: {
      sobre: ['Beyond code', 'Curiosity drives me. Explore the technologies I use.', 'Learn more about my background and experience.'],
      projetos: ['Every idea has a story', 'Choose a project to see what I am building. 🚀', 'Found something interesting? Let’s talk! 💻'],
      contato: ['A conversation can spark something great', 'Have an idea? I would love to hear it.', 'I enjoy turning ideas into projects.']
    },
    talk: 'Let’s talk', backStart: 'Back to home', notFound: 'Page not found.',
    toast: {
      '/sobre': ['Explore my background and experience.', '/projetos', 'View projects →'],
      '/projetos': ['Open a project to view the code on GitHub.', '/contato', 'Get in touch →'],
      '/contato': ['Let’s talk about technology and opportunities.', '/', 'Back to home ↑']
    }
  }
}
function useTexto() { const { idioma } = useIdioma(); return textos[idioma] }

const rotas = ['/', '/sobre', '/projetos', '/contato']
function Navegacao() {
  const { idioma, setIdioma } = useIdioma()
  const t = useTexto()
  const [aberto, setAberto] = useState(false)
  const [falando, setFalando] = useState(false)
  const location = useLocation()
  useEffect(() => () => window.speechSynthesis?.cancel(), [])
  function alternarVoz() {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return
    window.speechSynthesis.cancel()
    if (falando) { setFalando(false); return }
    const falas = idioma === 'pt' ? {
      '/': 'Olá, eu sou Iasmin Kubis, desenvolvedora de software. Explore meus projetos e minha experiência.',
      '/sobre': 'Aqui você conhece minha formação, experiência com desenvolvimento web, integrações e tecnologias.',
      '/projetos': 'Conheça meus projetos e as tecnologias usadas em cada solução.',
      '/contato': 'Você pode entrar em contato comigo pelos canais profissionais desta página.'
    } : {
      '/': 'Hello, I am Iasmin Kubis, a software developer. Explore my projects and experience.',
      '/sobre': 'Discover my background, web development experience, integrations, and technical skills.',
      '/projetos': 'Explore my projects and the technologies behind each solution.',
      '/contato': 'You can reach me through the professional contact options on this page.'
    }
    const frase = new SpeechSynthesisUtterance(
  falas[location.pathname] || falas['/']
)
const idiomaVoz = idioma === 'pt' ? 'pt-BR' : 'en-US'
const vozes = window.speechSynthesis.getVoices()
const nomesFemininos = idioma === 'pt'
  ? ['Francisca', 'Maria', 'Luciana', 'Camila', 'Helena']
  : ['Aria', 'Jenny', 'Samantha', 'Zira', 'Victoria', 'Sonia']
const vozesDoIdioma = vozes.filter(voz =>
  voz.lang.toLowerCase().startsWith(idioma === 'pt' ? 'pt' : 'en')
)
const vozFeminina = vozesDoIdioma.find(voz =>
  nomesFemininos.some(nome =>
    voz.name.toLowerCase().includes(nome.toLowerCase())
  )
)
frase.lang = idiomaVoz
if (vozFeminina) {
  frase.voice = vozFeminina
}
frase.rate = 0.9
frase.pitch = 1.05
frase.volume = 1
    frase.onend = () => setFalando(false)
    frase.onerror = () => setFalando(false)
    setFalando(true)
    window.speechSynthesis.speak(frase)
  }
  return <header className="navegacao-topo">
    <Link to="/" className="navegacao-logo" aria-label={`Iasmin Kubis — ${t.home}`}>IK<span>.</span></Link>
    <nav id="navegacao-links" className={`navegacao-links ${aberto ? 'abertos' : ''}`} aria-label="Portfolio">
      {rotas.map((path, i) => <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => isActive ? 'ativo' : ''}>{t.menu[i]}</NavLink>)}
    </nav>
    <div className="navegacao-direita">
      <div className="seletor-idioma" role="group" aria-label={idioma === 'pt' ? 'Idioma' : 'Language'}>
        <button type="button" lang="pt-BR" aria-pressed={idioma === 'pt'} onClick={() => setIdioma('pt')}>PT</button>
        <button type="button" lang="en" aria-pressed={idioma === 'en'} onClick={() => setIdioma('en')}>EN</button>
      </div>
      <button className="voz-toggle" hidden={!("speechSynthesis" in window)} type="button" onClick={alternarVoz} aria-pressed={falando} title={idioma === 'pt' ? 'Ouvir ou parar apresentação' : 'Play or stop spoken introduction'}>{falando ? '■' : '◖))'}<span>{idioma === 'pt' ? 'Voz' : 'Voice'}</span></button>
      <button type="button" className="navegacao-toggle" aria-label={aberto ? (idioma === 'pt' ? 'Fechar menu' : 'Close menu') : t.menuLabel} onClick={() => setAberto(v => !v)} aria-expanded={aberto} aria-controls="navegacao-links">{aberto ? '✕' : '☰'}</button>
    </div>
  </header>
}

function Inicio() {
  const { en } = useIdioma()
  const t = useTexto()
  const [fala, setFala] = useState('')
  const [falaRobo, setFalaRobo] = useState(false)
  const [tecnologia, setTecnologia] = useState(null)
  const [animando, setAnimando] = useState(false)
  const timers = useRef([])
  const clique = useRef(0)
  function programar(fn, ms) { const id = setTimeout(fn, ms); timers.current.push(id); return id }
  useEffect(() => () => { timers.current.forEach(clearTimeout); timers.current = [] }, [])
  function reagir(texto) {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setFalaRobo(false)
    setFala(texto.replace(/[💜✨💻🚀💌]/gu, '')); setAnimando(true)
    programar(() => setAnimando(false), 650)
    programar(() => setFala(''), 3500)
  }
  function clicar() {
    reagir(t.falas[clique.current % t.falas.length]); clique.current += 1
  }
  return <section className="pagina-inicio studio-page" aria-label={t.home}>
    <div className="studio-hero">
      <div className="studio-grid" aria-hidden="true" />
      <div className="studio-window" aria-hidden="true"><span /><span /><span /></div>
      <div className="studio-visual">
        <div className="studio-hologram studio-hologram--interativo">
  <span className="studio-hologram__eyebrow">
    {en ? 'TECH STACK' : 'TECNOLOGIAS'}
  </span>
  {['JAVA 21', 'SPRING BOOT', 'REST APIs', 'SQL · GIT'].map((tech) => (
    <button
      key={tech}
      type="button"
      className={tecnologia === tech ? 'tech-ativo' : ''}
      onClick={() => setTecnologia(tecnologia === tech ? null : tech)}
      aria-pressed={tecnologia === tech}
    >
      <span>{tech}</span>
      <span aria-hidden="true">+</span>
    </button>
  ))}
  {tecnologia && (
    <div className="studio-hologram__detalhe" role="status">
      {tecnologia === 'JAVA 21' && (en ? 'Building Java applications.' : 'Desenvolvimento de aplicações com Java.')}
      {tecnologia === 'SPRING BOOT' && (en ? 'Building backend applications and services.' : 'Construção de aplicações e serviços backend.')}
      {tecnologia === 'REST APIs' && (en ? 'Connecting services through APIs.' : 'Integração de sistemas e serviços por APIs.')}
      {tecnologia === 'SQL · GIT' && (en ? 'Databases and version control.' : 'Bancos de dados e controle de versões.')}
    </div>
  )}
</div>
        <button className={`studio-character ${animando ? 'studio-character--active' : ''}`} type="button" onClick={clicar} aria-label={t.react}>
          <img src="/abertura360/frente-azul.png" alt="" />
          <img
  className="studio-eyes-closed"
  src="/abertura360/piscada-azul.png"
  alt=""
  aria-hidden="true"
/>
        </button>
        <div className="studio-desk" aria-hidden="true"><span /></div>
        <>
  <button
    type="button"
    className={`studio-robot robot-premium ${falaRobo ? 'robot-premium--ativo' : ''}`}
    onClick={() => { setFala(''); setFalaRobo(!falaRobo) }}
    aria-label={!en ? 'Conversar com o robô' : 'Talk to the robot'}
    aria-expanded={falaRobo}
  >
    <span className="robot-premium__antena" />
    <span className="robot-premium__cabeca">
      <span className="robot-premium__visor">
        <span className="robot-premium__olho" />
        <span className="robot-premium__olho" />
      </span>
    </span>
    <span className="robot-premium__corpo">
      <span className="robot-premium__nucleo" />
    </span>
    <span className="robot-premium__braco robot-premium__braco--esq" />
    <span className="robot-premium__braco robot-premium__braco--dir" />
  </button>
  {falaRobo && (
    <div className="robot-mensagem" role="status">
      <strong>{en ? 'ASSISTANT' : 'ASSISTENTE'}</strong>
      <p>
        {!en
          ? 'Olá! Sou o assistente da Iasmin. Explore suas habilidades, projetos e experiências!'
          : 'Hello! I am Iasmin’s assistant. Explore her skills, projects, and experience!'}
      </p>
      <button
        type="button"
        onClick={() => setFalaRobo(false)}
        aria-label={en ? "Close" : "Fechar"}
      >
        ×
      </button>
    </div>
  )}
</>
        {fala && <div className="studio-speech" role="status"><button type="button" aria-label={en ? "Close" : "Fechar"} onClick={() => setFala('')}>×</button>{fala}</div>}
      </div>
      <div className="studio-copy">
        <span className="studio-overline">{t.heroEyebrow}</span>
        <h1>IASMIN <span>KUBIS</span></h1>
        <h2>{t.heroRole}</h2>
        <p>{t.heroStatement}</p>
        <div className="studio-actions">
          <Link to="/projetos" onMouseEnter={() => reagir(t.projectsHint)}>{t.projects}<span aria-hidden="true">↗</span></Link>
          <Link to="/sobre">{t.menu[1]}<span aria-hidden="true">→</span></Link>
        </div>
        <span className="studio-tech">{t.heroTech}</span>
        <span className="studio-scroll">01 / 04 · {t.explore}</span>
      </div>
    </div>
    <div className="convite-explorar studio-next"><span>{t.explore}</span><Link to="/sobre" aria-label={t.menu[1]}>↓</Link></div>
  </section>
}

const poses = {
  sobre: ['/abertura360/frente-azul.png', '/abertura360/acenando.png'],
  projetos: ['/abertura360/frente-azul.png', '/abertura360/apontando.png'],
  contato: ['/abertura360/frente-azul.png', '/abertura360/acenando.png']
}
function PersonagemNasPaginas({ pagina }) {
  const t = useTexto()
  const navigate = useNavigate()
  const [reagindo, setReagindo] = useState(false)
  const [fala, setFala] = useState('')
  const timer = useRef(null)
  const respostas = t.versoes[pagina]
  function reagir() {
    setReagindo(true); setFala(respostas[2]); clearTimeout(timer.current)
    timer.current = setTimeout(() => { setReagindo(false); setFala('') }, 2300)
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    const seletores = {
      sobre: '.sobre-experiencia__chip',
      projetos: '.vitrine__card, .vitrine__filtro',
      contato: '.contato-experiencia__opcao'
    }
    function ouvirClique(evento) {
      if (evento.target.closest?.(seletores[pagina])) {
        setReagindo(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setReagindo(false), 1400)
      }
    }
    document.addEventListener('click', ouvirClique)
    return () => document.removeEventListener('click', ouvirClique)
  }, [pagina])
  return <aside className={`personagem-cena personagem-cena--${pagina}`} aria-label={t.react}>
    <div className="personagem-cena__figura">
      <img className={`personagem-cena__pose ${reagindo ? 'personagem-cena__pose--oculta' : ''}`} src={poses[pagina][0]} alt="" />
      <img className={`personagem-cena__pose personagem-cena__pose--reacao ${reagindo ? 'personagem-cena__pose--ativa' : ''}`} src={poses[pagina][1]} alt="" aria-hidden="true" />
      <button type="button" className="personagem-cena__interagir" onClick={reagir} aria-label={t.react} />
    </div>
    <div className="personagem-cena__texto" aria-live="polite">
      <span className="personagem-cena__assinatura">{t.brand}</span><strong>{respostas[0]}</strong><p>{fala || respostas[1]}</p>
      <div className="personagem-cena__acoes">
        {pagina !== 'projetos' && <button type="button" onClick={() => navigate('/projetos')}>{t.projects} ↗</button>}
        {pagina !== 'contato' && <button type="button" onClick={() => navigate('/contato')}>{t.talk} ↗</button>}
        {pagina === 'contato' && <button type="button" onClick={() => navigate('/')}>{t.backStart} ↗</button>}
      </div>
    </div>
  </aside>
}
function RodapeNavegacao({ destino, legenda, texto }) {
  return (
    <footer className="proxima-pagina">
      <Link className="proxima-pagina__link" to={destino}>
        <span className="proxima-pagina__legenda">{legenda}</span>
        <span className="proxima-pagina__titulo">{texto} <span aria-hidden="true">↗</span></span>
      </Link>
    </footer>
  )
}
function PaginaSobre() { const t = useTexto(); return <div className="pagina-interna"><div className="pagina-abertura pagina-abertura-viva"><div className="pagina-abertura__texto"><span className="etiqueta-pagina">{t.sobreTop}</span><h1>{t.sobreTitle[0]}<em>{t.sobreTitle[1]}</em></h1><p>{t.sobreDesc}</p></div><PersonagemNasPaginas pagina="sobre" /></div><SobreMim /><RodapeNavegacao destino="/projetos" legenda={t.next} texto={t.nextProjects} /></div> }
function PaginaProjetos() { const t = useTexto(); return <div className="pagina-interna"><div className="pagina-abertura pagina-abertura-viva"><div className="pagina-abertura__texto"><span className="etiqueta-pagina">{t.projetosTop}</span><h1>{t.projetosTitle[0]}<em>{t.projetosTitle[1]}</em></h1><p>{t.projetosDesc}</p></div><PersonagemNasPaginas pagina="projetos" /></div><Projetos /><RodapeNavegacao destino="/contato" legenda={t.next} texto={t.contact} /></div> }
function PaginaContato() { const t = useTexto(); return <div className="pagina-interna"><div className="pagina-abertura pagina-abertura-viva"><div className="pagina-abertura__texto"><span className="etiqueta-pagina">{t.contatoTop}</span><h1>{t.contatoTitle[0]}<em>{t.contatoTitle[1]}</em></h1><p>{t.contatoDesc}</p></div><PersonagemNasPaginas pagina="contato" /></div><Contato /><RodapeNavegacao destino="/" legenda={t.backLabel} texto={t.back} /></div> }
function TrocaDePagina() {
  const { idioma } = useIdioma()
  const location = useLocation()
  const t = useTexto()
  const [mostrarAbertura, setMostrarAbertura] = useState(() => {
    if (location.pathname !== '/') return false
    try { return sessionStorage.getItem('abertura360-iasmin') !== 'ok' }
    catch { return true }
  })
  function fecharAbertura() {
    try { sessionStorage.setItem('abertura360-iasmin', 'ok') } catch { /* armazenamento bloqueado */ }
    setMostrarAbertura(false)
  }
  useEffect(() => {
    window.scrollTo(0, 0)
    const pagina = t.menu[rotas.indexOf(location.pathname)] || t.notFound
    document.title = pagina + ' | Iasmin Kubis'
  }, [location.key, location.pathname, t])
  if (mostrarAbertura) return <Abertura360 onFinish={fecharAbertura} />
  return <main className="portfolio portfolio-com-paginas">
    <Navegacao key={location.key + idioma} /><div className="troca-pagina" key={location.key}><Routes location={location}><Route path="/" element={<Inicio />} /><Route path="/sobre" element={<PaginaSobre />} /><Route path="/projetos" element={<PaginaProjetos />} /><Route path="/contato" element={<PaginaContato />} /><Route path="*" element={<div className="pagina-abertura"><h1>{t.notFound}</h1><Link to="/">{t.backStart}</Link></div>} /></Routes></div><Aviso key={'aviso-' + location.key + idioma} mensagem={t.toast[location.pathname]} /></main>
}
function Aviso({ mensagem }) {
  const { en } = useIdioma()
  const [aviso, setAviso] = useState(mensagem)
  useEffect(() => {
    const timer = setTimeout(() => setAviso(null), 4500)
    return () => clearTimeout(timer)
  }, [])
  return aviso && <aside className="assistente-secao assistente-navegacao" role="status"><span className="assistente-simbolo" aria-hidden="true">✦</span><div className="assistente-texto"><strong>IASMIN KUBIS</strong><p>{aviso[0]}</p><Link className="assistente-acao" to={aviso[1]} onClick={() => setAviso(null)}>{aviso[2]}</Link></div><button type="button" className="assistente-fechar" aria-label={en ? "Close" : "Fechar"} onClick={() => setAviso(null)}>×</button></aside>
}
export default function App() { return <IdiomaProvider><BrowserRouter><TrocaDePagina /></BrowserRouter></IdiomaProvider> }
