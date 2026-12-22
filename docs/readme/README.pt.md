<div align="center">

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/pt/banniere-dark.svg" /><img src="../../assets/readme/pt/banniere-light.svg" alt="AXION SPORT. O placar diz quem está ganhando. O AXION mostra quem domina." width="100%" /></picture></a>

# AXION SPORT

### O placar diz quem está ganhando. O AXION mostra quem domina.

O AXION analisa o futebol ao vivo. O aplicativo mede a cada minuto a pressão das duas equipes em mais de
1.500 competições e estima, antes do jogo, a probabilidade de 36 placares a partir dos últimos 5 ou 10 jogos delas.

[![Site](https://img.shields.io/badge/Site-axionsport.fr-1349e6?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr)
[![Android](https://img.shields.io/badge/Android-Google%20Play-1349e6?style=for-the-badge&labelColor=0b0f17&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=fr.axionsport.app)
[![Vídeo](https://img.shields.io/badge/V%C3%ADdeo-2%20min%2022-d0121b?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/tuto/)
[![Guia](https://img.shields.io/badge/Guia-9%20cap%C3%ADtulos-334155?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/guide)

**[Jogos de hoje](https://axionsport.fr/pt/hoje)** · **[O comando](#para-desenvolvedores-e-agentes-de-ia)** · **[Documentação](#documentação)** · **[Desenvolvedores](../developers.md)** · **[Novidades](#novidades-de-21-a-23-de-dezembro-de-2026)**

[Français](../../README.md) · [English](README.en.md) · [Español](README.es.md) · **Português** · [Deutsch](README.de.md) · [Italiano](README.it.md)

</div>

## O site, ao vivo

Estas duas imagens vêm de axionsport.fr e mudam sozinhas: a programação e os placares do dia, e os jogos mais dominados da última semana.

| | |
|:---:|:---:|
| <a href="https://axionsport.fr/pt/hoje"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/pt/jour/aujourdhui.svg?theme=dark" /><img src="https://axionsport.fr/carte/pt/jour/aujourdhui.svg" alt="Os jogos de hoje, com horários e placares" width="100%" /></picture></a> | <a href="https://axionsport.fr/pt/dominio"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/pt/domination/derniere.svg?theme=dark" /><img src="https://axionsport.fr/carte/pt/domination/derniere.svg" alt="Os jogos mais dominados da última semana" width="100%" /></picture></a> |

## A visita em vídeo

<a href="https://axionsport.fr/tuto/"><img src="../../assets/readme/pt/video.webp" alt="Prévia animada: a curva de pressão, os filtros, EV+, a matriz de placares e o aplicativo no computador e no celular" width="100%" /></a>

A visita completa dura 2 min 22, em francês com legendas em português, inglês e espanhol. [Assistir em axionsport.fr](https://axionsport.fr/tuto/) ou [baixar o MP4](https://github.com/LuujnaFRA/AXION-SPORT/raw/main/assets/video/axion-visite-complete.mp4).

## Em resumo

| | | |
|:---:|:---:|:---:|
| <img src="../../assets/icons/competitions.svg" width="40" alt="" /><br />**1.500+**<br /><sub>competições acompanhadas ao vivo</sub> | <img src="../../assets/icons/pryvx.svg" width="40" alt="" /><br />**0 a 100**<br /><sub>índice de pressão PRYVX, a cada minuto</sub> | <img src="../../assets/icons/matrice.svg" width="40" alt="" /><br />**36 placares**<br /><sub>estimados antes do jogo, de 0-0 a 5-5</sub> |
| <img src="../../assets/icons/filtres.svg" width="40" alt="" /><br />**10 filtros**<br /><sub>8 deles criados pelo AXION</sub> | <img src="../../assets/icons/temps.svg" width="40" alt="" /><br />**15 segundos**<br /><sub>entre duas atualizações com o AXION Pro</sub> | <img src="../../assets/icons/langues.svg" width="40" alt="" /><br />**6 idiomas**<br /><sub>aplicativo, guia e páginas dos jogos</sub> |

## A pressão, minuto a minuto

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/pt/pression-dark.webp" /><img src="../../assets/readme/pt/pression-light.webp" alt="Três jogos ao vivo, cada um com a curva de pressão das duas equipes" width="100%" /></picture>

- **Uma curva por equipe**, azul em casa, vermelha fora, em uma escala fixa de 0 a 100: um 80 na Ligue 1 se compara a um 80 na Premier League.
- **Gols e cartões no minuto exato**, com os acréscimos. Dá para ver o que a curva fazia logo antes.
- **Estatísticas oficiais**: xG, chutes no gol, escanteios, impedimentos, divisão dos passes. Quando uma competição não publica nenhuma, o cartão avisa; o AXION não inventa nada.

<sub>Capturas do aplicativo real com jogos de exemplo: os placares mostrados são fictícios.</sub>

## 36 placares estimados antes do jogo

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/pt/probabilites-dark.webp" /><img src="../../assets/readme/pt/probabilites-light.webp" alt="A matriz de 36 placares, os três mais prováveis e as médias das duas equipes" width="100%" /></picture>

O AXION usa os **últimos 5 ou 10 jogos oficiais** de cada equipe, nunca o jogo em andamento, e calcula:

- a probabilidade de cada placar, de 0-0 a 5-5;
- os **três placares mais prováveis**;
- a parte de cada desfecho: mandante, empate, visitante;
- as médias das duas equipes: gols, xG, chutes, posse, escanteios.

É uma estimativa estatística, nunca uma promessa de resultado. [Como é calculado](../probabilites.md) (em francês)

## EV+: está perdendo, mas domina

Um jogo entra no filtro EV+ quando as quatro condições são atendidas, e sai assim que uma delas falha:

| | |
|---|---|
| **Minuto** | 70 ou mais |
| **Placar** | equipe perdendo por 1 a 3 gols |
| **Jogadores** | nenhum cartão vermelho para a equipe que perde |
| **Pressão** | pelo menos 30 pontos PRYVX a mais que o adversário |

O [simulador do guia](https://axionsport.fr/guide/filtres) aplica exatamente esta regra: ajuste o minuto, o placar e a pressão, e ele dá o veredito.

<details>
<summary><b>Os 10 filtros</b></summary>

| Filtro | O que mostra |
|---|---|
| **Todos os jogos** | Todos os jogos ao vivo. O único filtro da versão gratuita. |
| **Favoritos** | Os jogos marcados com a estrela. |
| **EV+** | Uma equipe que perde e domina com clareza, a partir do minuto 70. |
| **Popular** | Competições profissionais: ligas, copas nacionais, europeias e internacionais. |
| **1º tempo** | Do minuto 1 ao 45. |
| **2º tempo** | A partir do minuto 46. |
| **Cartão vermelho** | Pelo menos uma expulsão. |
| **Empate 70'+** | Placar igual a partir do minuto 70. |
| **Alta pressão ≥ 75 %** | Uma equipe atinge um índice de 75 ou mais. |
| **Money Time 80'+** | Jogos ainda em andamento no minuto 80. |

</details>

## Todos os detalhes do jogo

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/pt/detail-dark.webp" /><img src="../../assets/readme/pt/detail-light.webp" alt="Estatísticas e eventos de Bayern de Munique – Borussia Dortmund" width="100%" /></picture>

Posse, xG, chutes, ataques perigosos, escanteios, faltas e cartões, no jogo inteiro ou por tempo. Gols, cartões e substituições, na ordem.

## Computador, tablet e celular

<table>
<tr>
<td width="76%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/pt/ordinateur-dark.webp" /><img src="../../assets/readme/pt/ordinateur-light.webp" alt="A lista de jogos ao vivo no computador" width="100%" /></picture></td>
<td width="24%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/pt/telephone-dark.webp" /><img src="../../assets/readme/pt/telephone-light.webp" alt="A mesma lista no celular" width="100%" /></picture></td>
</tr>
</table>

| | | |
|:---:|---|---|
| <img src="../../assets/icons/web.svg" width="28" alt="" /> | **Navegador** | [axionsport.fr](https://axionsport.fr), sem instalar nada |
| <img src="../../assets/icons/android.svg" width="28" alt="" /> | **Android** | [Google Play](https://play.google.com/store/apps/details?id=fr.axionsport.app) |
| <img src="../../assets/icons/mobile.svg" width="28" alt="" /> | **iPhone e iPad** | no Safari: Compartilhar e “Adicionar à Tela de Início” |

Uma só conta em todo lugar, em francês, inglês, espanhol, português, alemão e italiano, com tema claro ou escuro.

## Páginas abertas a todos

Sem conta, atualizadas todos os dias, em seis idiomas:

| | |
|---|---|
| **[Jogos de hoje](https://axionsport.fr/pt/hoje)** | programação, ao vivo e placares |
| **[Resultados](https://axionsport.fr/pt/resultados)** | todos os placares do dia, com o essencial da pressão |
| **[Domínio](https://axionsport.fr/pt/dominio)** | toda segunda-feira, os jogos mais dominados da semana |
| **[Incorporar o AXION](https://axionsport.fr/integrer/)** | um banner gratuito para um site ou uma stream |

Cada jogo também tem a sua prévia, o seu resumo com a curva completa e o histórico de confrontos.

## Grátis ou AXION Pro

| | Grátis | AXION Pro |
|---|---|---|
| **Jogos ao vivo abertos** | 3, até 6 com convites | todos |
| **Matriz de placares e probabilidades** | exemplo em 32 jogos de demonstração | todos os jogos |
| **Sinal e filtro EV+** | 24 h de presente após 7 dias seguidos | sim |
| **Filtros** | “Todos os jogos” | os 10 |
| **Central de alertas** | não | sons e notificações por filtro |
| **Atualização** | 45 segundos | 15 segundos |
| **Aparelhos ao mesmo tempo** | 1 | 2 |
| **Resposta do suporte** | em até 24 h | em até 12 h |

| Plano | Preço | Por mês |
|---|---:|---:|
| Mensal | 16,99 € | 16,99 € |
| 6 meses | 79,99 € | 13,33 € |
| Anual | 129,99 € | 10,83 € |

**3 dias de teste** para uma primeira assinatura, sem cobrança durante o teste. Cancelamento em um clique, sem custo. IVA não aplicável, art. 293 B do código fiscal francês.

## Para desenvolvedores e agentes de IA

Tudo é somente leitura, sem conta nem chave. Com Node 18 ou mais recente:

```bash
npx github:LuujnaFRA/AXION-SPORT today
npx github:LuujnaFRA/AXION-SPORT pressure https://axionsport.fr/match/lyon-marseille-1552854
```

| | | |
|:---:|---|---|
| <img src="../../assets/icons/courbe.svg" width="28" alt="" /> | **[Terminal](../developers.md#the-command)** | os jogos do dia, os placares e a pressão, com um comando |
| <img src="../../assets/icons/stats.svg" width="28" alt="" /> | **[JavaScript e TypeScript](../developers.md#the-javascript-client)** | um cliente sem dependências, para Node e o navegador |
| <img src="../../assets/icons/agents.svg" width="28" alt="" /> | **[Assistentes de IA](../developers.md#the-mcp-server)** | um servidor MCP público, somente leitura |
| <img src="../../assets/icons/partage.svg" width="28" alt="" /> | **[Cartões para compartilhar](../developers.md#shareable-cards)** | uma imagem por jogo, equipe, competição ou rodada |
| <img src="../../assets/icons/video.svg" width="28" alt="" /> | **[Banner](../developers.md#the-live-banner)** | a pressão ao vivo em um site ou no OBS |

Exemplos prontos para executar: [Node](../../examples/node), [Python](../../examples/python), [curl](../../examples/curl), [PowerShell](../../examples/powershell) e [HTML](../../examples/html).

Para conectar um assistente (Claude, Cursor, VS Code):

```json
{
  "mcpServers": {
    "axion-sport": { "type": "http", "url": "https://axionsport.fr/mcp" }
  }
}
```

Quatro ferramentas: programação do dia com os placares, busca de jogos encerrados, resumo da pressão de um jogo, informações do site.

| | |
|---|---|
| Apresentação para assistentes | [/llms.txt](https://axionsport.fr/llms.txt) · [/llms-full.txt](https://axionsport.fr/llms-full.txt) |
| Guia em Markdown | [/guide.md](https://axionsport.fr/guide.md) |
| Ficha do servidor | [/.well-known/mcp/server-card.json](https://axionsport.fr/.well-known/mcp/server-card.json) |
| Banner para incorporar | [/integrer](https://axionsport.fr/integrer/) |

O código do aplicativo e o cálculo do PRYVX continuam proprietários.

## Novidades de 21 a 23 de dezembro de 2026

- **Uma imagem para cada página**: jogos, prévias, equipes, competições, confrontos e rodadas têm o seu cartão, para baixar ou colar em um site.
- **Banners e logos animados** no perfil, reservados ao AXION Pro. Os emblemas continuam gratuitos.
- **Matriz de placares e probabilidades**: 36 placares, os três mais prováveis e as médias das duas equipes.
- **Estritamente 5 ou 10 jogos**: só jogos oficiais, sem amistosos; quando falta uma estatística, o número de jogos medidos aparece ao lado do valor.
- **EV+**: o filtro das equipes que perdem mas dominam tem um nome mais curto e uma regra pública.
- **Vídeo inicial**: a visita completa em 2 min 22, no aplicativo real.
- **Seis idiomas** no aplicativo, no guia e nas páginas dos jogos.
- **Página inicial e percurso**: uma página inicial mais direta, um pagamento mais simples e ajuda “?” onde surgem as dúvidas.

[Notas de versão](https://axionsport.fr/patch)

## Documentação

A documentação detalhada está em francês.

| Descobrir | Usar | Sua conta | Entender |
|---|---|---|---|
| [Recursos](../fonctionnalites.md) | [Guia de uso](../guide-utilisateur.md) | [Conta e perfil](../compte-et-profil.md) | [Tecnologia](../technologie.md) |
| [Probabilidades](../probabilites.md) | [Guia e ajuda](../guide-et-aide.md) | [Níveis e medalhas](../progression-et-badges.md) | [Privacidade e segurança](../confidentialite-securite.md) |
| [Capturas de tela](../captures.md) | [Perguntas frequentes](../faq.md) | [Convites](../parrainage.md) | [Plataformas](../plateformes.md) |
| [Páginas dos jogos](../pages-des-matchs.md) | [Suporte](../support.md) | [Planos](../offres.md) | [Evolução](../evolutions.md) |

**Para ir além** (em inglês ou francês): [Desenvolvedores](../developers.md) · [Arquitetura](../architecture.en.md) · [Kit de imprensa](../presse.md) · [Contribuir](../../CONTRIBUTING.md)

## Contato

[axionsport.fr/contact](https://axionsport.fr/contact) ou [axion.momentum@gmail.com](mailto:axion.momentum@gmail.com). Uma falha de segurança deve ser comunicada [em particular](../../SECURITY.md).

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/pt/ouverture-dark.webp" /><img src="../../assets/readme/pt/ouverture-light.webp" alt="AXION: o cartão de Real Madrid – Manchester City com a curva de pressão e a matriz de 36 placares de Paris Saint-Germain – Marselha" width="100%" /></picture></a>

---

<sub>O AXION mede o que acontece em campo e estima probabilidades a partir de jogos já disputados. Nenhum resultado é garantido.</sub>

<sub>© 2026 LUUJNARTS, Irigny, França · SIRET 108 406 885 00013. AXION, AXION SPORT e PRYVX são sinais distintivos da LUUJNARTS. Os nomes e escudos dos clubes pertencem aos seus proprietários. Este repositório apresenta o serviço e não contém o seu código-fonte. [Licença](../../LICENSE)</sub>
