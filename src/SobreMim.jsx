import { useState } from 'react'
import { useIdioma } from './useIdioma'
import './SobreMim.css'

const areas = [
  {
    nome: ['Desenvolvimento', 'Development'],
    titulo: ['Do anúncio à tela do celular', 'From a listing to a mobile screen'],
    texto: [
      'Desenvolvi as versões mobile dos marketplaces de imóveis e veículos, adaptando a exibição dos anúncios para telas menores.',
      'I developed the mobile versions of the real estate and automotive marketplaces, adapting the listing layouts for smaller screens.'
    ],
    ferramentas: 'PHP · JavaScript · HTML · CSS'
  },
  {
    nome: ['Integrações', 'Integrations'],
    titulo: ['Como um anúncio chega a outro site', 'How a listing reaches another site'],
    texto: [
      'Já conectei sites para que anúncios de imóveis cadastrados em uma plataforma aparecessem em outra. Também integrei serviços de pagamento e testei as respostas das APIs.',
      'I’ve connected websites so that property listings published on one platform could appear on another. I’ve also integrated payment services and tested API responses.'
    ],
    ferramentas: 'APIs REST · SQL'
  },
  {
    nome: ['Testes e automação', 'Testing & automation'],
    titulo: ['Como verifico uma entrega', 'How I check a release'],
    texto: [
      'Faço testes manuais e de integração, investigo falhas e corrijo bugs. Também automatizo cenários de teste com Playwright, JUnit e Cucumber e uso o SonarQube para analisar a qualidade do código.',
      'I run manual and integration tests, investigate failures and fix bugs. I also automate test scenarios with Playwright, JUnit and Cucumber and use SonarQube to review code quality.'
    ],
    ferramentas: 'Playwright · JUnit · Cucumber · SonarQube'
  }
]

export default function SobreMim({ children }) {
  const { en } = useIdioma()
  const [ativa, setAtiva] = useState(0)
  const idioma = en ? 1 : 0
  const area = areas[ativa]
  return (
    <section id="sobre" className="perfil" aria-labelledby="perfil-nome">
      <div className="perfil-intro">
        <div>
          <span className="perfil-tag">{en ? '01 / About me' : '01 / Sobre mim'}</span>
          <h1 id="perfil-nome">Iasmin <em>Mara Kubis</em></h1>
          <p>{en
            ? 'I’ve worked at Sobieski since 2023. I developed the desktop and mobile versions of real estate and automotive marketplace websites for Brazilian and international markets.'
            : 'Trabalho na Sobieski desde 2023. Lá, desenvolvi os sites e as versões mobile de marketplaces de imóveis e veículos para os mercados nacional e internacional.'}</p>
          <p>{en
            ? 'Working in sales taught me to listen closely and understand what people need. I enjoy being involved at different stages of a project, from the first conversation about a request to building, testing and improving the software.'
            : 'Na área comercial, aprendi a ouvir as pessoas para entender o que elas precisam. Gosto de participar de diferentes etapas de um projeto, desde a primeira conversa sobre uma demanda até o desenvolvimento, os testes e as melhorias no sistema.'}</p>
        </div>
        {children}
      </div>
      <div className="perfil-trabalho">
        <div>
          <h2>{en ? 'My day-to-day work' : 'Meu dia a dia'}</h2>
          <div className="perfil-areas" role="group" aria-label={en ? 'Areas of work' : 'Áreas de atuação'}>
            {areas.map((item, i) => (
              <button type="button" key={item.nome[0]} aria-pressed={ativa === i}
                aria-controls="perfil-exemplo" onClick={() => setAtiva(i)}>
                {item.nome[idioma]} <span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
        <article id="perfil-exemplo" aria-live="polite" aria-atomic="true">
          <h3>{area.titulo[idioma]}</h3>
          <p>{area.texto[idioma]}</p>
          <strong>{area.ferramentas}</strong>
        </article>
      </div>
    </section>
  )
}
