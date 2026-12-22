<div align="center">

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/es/banniere-dark.svg" /><img src="../../assets/readme/es/banniere-light.svg" alt="AXION SPORT. El marcador dice quién va ganando. AXION muestra quién domina." width="100%" /></picture></a>

# AXION SPORT

### El marcador dice quién va ganando. AXION muestra quién domina.

AXION analiza el fútbol en directo. La aplicación mide cada minuto la presión de los dos equipos en más de
1.500 competiciones y estima, antes del partido, la probabilidad de 36 marcadores a partir de sus últimos 5 o 10 partidos.

[![Web](https://img.shields.io/badge/Web-axionsport.fr-1349e6?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr)
[![Android](https://img.shields.io/badge/Android-Google%20Play-1349e6?style=for-the-badge&labelColor=0b0f17&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=fr.axionsport.app)
[![Vídeo](https://img.shields.io/badge/V%C3%ADdeo-2%20min%2022-d0121b?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/tuto/)
[![Guía](https://img.shields.io/badge/Gu%C3%ADa-9%20cap%C3%ADtulos-334155?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/guide)

**[Partidos de hoy](https://axionsport.fr/es/hoy)** · **[El comando](#para-desarrolladores-y-agentes-de-ia)** · **[Documentación](#documentación)** · **[Desarrolladores](../developers.md)** · **[Novedades](#novedades-del-21-al-23-de-diciembre-de-2026)**

[Français](../../README.md) · [English](README.en.md) · **Español** · [Português](README.pt.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

</div>

## El sitio, en directo

Estas dos imágenes vienen de axionsport.fr y cambian solas: el programa y los marcadores del día, y los partidos más dominados de la última semana.

| | |
|:---:|:---:|
| <a href="https://axionsport.fr/es/hoy"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/es/jour/aujourdhui.svg?theme=dark" /><img src="https://axionsport.fr/carte/es/jour/aujourdhui.svg" alt="Los partidos de hoy, con horarios y marcadores" width="100%" /></picture></a> | <a href="https://axionsport.fr/es/dominio"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/es/domination/derniere.svg?theme=dark" /><img src="https://axionsport.fr/carte/es/domination/derniere.svg" alt="Los partidos más dominados de la última semana" width="100%" /></picture></a> |

## La visita en vídeo

<a href="https://axionsport.fr/tuto/"><img src="../../assets/readme/es/video.webp" alt="Vista previa animada: la curva de presión, los filtros, EV+, la matriz de marcadores y la aplicación en ordenador y móvil" width="100%" /></a>

La visita completa dura 2 min 22, en francés con subtítulos en español, inglés y portugués. [Verla en axionsport.fr](https://axionsport.fr/tuto/) o [descargar el MP4](https://github.com/LuujnaFRA/AXION-SPORT/raw/main/assets/video/axion-visite-complete.mp4).

## En breve

| | | |
|:---:|:---:|:---:|
| <img src="../../assets/icons/competitions.svg" width="40" alt="" /><br />**1.500+**<br /><sub>competiciones seguidas en directo</sub> | <img src="../../assets/icons/pryvx.svg" width="40" alt="" /><br />**0 a 100**<br /><sub>índice de presión PRYVX, cada minuto</sub> | <img src="../../assets/icons/matrice.svg" width="40" alt="" /><br />**36 marcadores**<br /><sub>estimados antes del partido, de 0-0 a 5-5</sub> |
| <img src="../../assets/icons/filtres.svg" width="40" alt="" /><br />**10 filtros**<br /><sub>8 de ellos creados por AXION</sub> | <img src="../../assets/icons/temps.svg" width="40" alt="" /><br />**15 segundos**<br /><sub>entre dos actualizaciones con AXION Pro</sub> | <img src="../../assets/icons/langues.svg" width="40" alt="" /><br />**6 idiomas**<br /><sub>aplicación, guía y páginas de partidos</sub> |

## La presión, minuto a minuto

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/es/pression-dark.webp" /><img src="../../assets/readme/es/pression-light.webp" alt="Tres partidos en directo, cada uno con la curva de presión de los dos equipos" width="100%" /></picture>

- **Una curva por equipo**, azul en casa, roja fuera, en una escala fija de 0 a 100: un 80 en la Ligue 1 se compara con un 80 en la Premier League.
- **Goles y tarjetas en su minuto exacto**, tiempo añadido incluido. Se ve qué hacía la curva justo antes.
- **Estadísticas oficiales**: xG, tiros a puerta, córners, fueras de juego, reparto de pases. Si una competición no las publica, la tarjeta lo indica; AXION no inventa nada.

<sub>Capturas de la aplicación real con partidos de ejemplo: los marcadores mostrados son ficticios.</sub>

## 36 marcadores estimados antes del partido

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/es/probabilites-dark.webp" /><img src="../../assets/readme/es/probabilites-light.webp" alt="La matriz de 36 marcadores, los tres más probables y las medias de los dos equipos" width="100%" /></picture>

AXION toma los **últimos 5 o 10 partidos oficiales** de cada equipo, nunca el partido en curso, y calcula:

- la probabilidad de cada marcador, de 0-0 a 5-5;
- los **tres marcadores más probables**;
- la parte de cada desenlace: local, empate, visitante;
- las medias de los dos equipos: goles, xG, tiros, posesión, córners.

Es una estimación estadística, nunca una promesa de resultado. [Cómo se calcula](../probabilites.md) (en francés)

## EV+: va perdiendo, pero domina

Un partido entra en el filtro EV+ cuando se cumplen las cuatro condiciones, y sale en cuanto falla una:

| | |
|---|---|
| **Minuto** | 70 o más |
| **Marcador** | equipo que pierde por 1 a 3 goles |
| **Jugadores** | ninguna tarjeta roja para el equipo que pierde |
| **Presión** | al menos 30 puntos PRYVX más que el rival |

El [simulador de la guía](https://axionsport.fr/guide/filtres) aplica exactamente esta regla: ajuste el minuto, el marcador y la presión, y dará el veredicto.

<details>
<summary><b>Los 10 filtros</b></summary>

| Filtro | Qué muestra |
|---|---|
| **Todos los partidos** | Todos los partidos en directo. El único filtro de la versión gratuita. |
| **Favoritos** | Los partidos marcados con la estrella. |
| **EV+** | Un equipo que va perdiendo y domina con claridad, desde el minuto 70. |
| **Popular** | Competiciones profesionales: ligas, copas nacionales, europeas e internacionales. |
| **1.ª parte** | Del minuto 1 al 45. |
| **2.ª parte** | A partir del minuto 46. |
| **Tarjeta roja** | Al menos una expulsión. |
| **Empate 70'+** | Marcador igualado a partir del minuto 70. |
| **Alta presión ≥ 75 %** | Un equipo alcanza un índice de 75 o más. |
| **Money Time 80'+** | Partidos aún en juego en el minuto 80. |

</details>

## Todo el detalle del partido

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/es/detail-dark.webp" /><img src="../../assets/readme/es/detail-light.webp" alt="Estadísticas y eventos de Bayern de Múnich – Borussia Dortmund" width="100%" /></picture>

Posesión, xG, tiros, ataques peligrosos, córners, faltas y tarjetas, en todo el partido o por partes. Goles, tarjetas y cambios, en orden.

## Ordenador, tableta y móvil

<table>
<tr>
<td width="76%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/es/ordinateur-dark.webp" /><img src="../../assets/readme/es/ordinateur-light.webp" alt="La lista de partidos en directo en ordenador" width="100%" /></picture></td>
<td width="24%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/es/telephone-dark.webp" /><img src="../../assets/readme/es/telephone-light.webp" alt="La misma lista en el móvil" width="100%" /></picture></td>
</tr>
</table>

| | | |
|:---:|---|---|
| <img src="../../assets/icons/web.svg" width="28" alt="" /> | **Navegador** | [axionsport.fr](https://axionsport.fr), sin instalar nada |
| <img src="../../assets/icons/android.svg" width="28" alt="" /> | **Android** | [Google Play](https://play.google.com/store/apps/details?id=fr.axionsport.app) |
| <img src="../../assets/icons/mobile.svg" width="28" alt="" /> | **iPhone y iPad** | en Safari: Compartir y «Añadir a pantalla de inicio» |

Una sola cuenta en todas partes, en francés, inglés, español, portugués, alemán e italiano, con tema claro u oscuro.

## Páginas abiertas a todos

Sin cuenta, actualizadas cada día, en seis idiomas:

| | |
|---|---|
| **[Partidos de hoy](https://axionsport.fr/es/hoy)** | programa, directo y marcadores |
| **[Resultados](https://axionsport.fr/es/resultados)** | todos los marcadores del día, con lo esencial de la presión |
| **[Dominio](https://axionsport.fr/es/dominio)** | cada lunes, los partidos más dominados de la semana |
| **[Integrar AXION](https://axionsport.fr/integrer/)** | un banner gratuito para una web o un stream |

Cada partido tiene además su previa, su resumen con la curva completa y el historial de enfrentamientos.

## Gratis o AXION Pro

| | Gratis | AXION Pro |
|---|---|---|
| **Partidos en directo abiertos** | 3, hasta 6 con invitaciones | todos |
| **Matriz de marcadores y probabilidades** | ejemplo en 32 partidos de demostración | todos los partidos |
| **Señal y filtro EV+** | 24 h de regalo tras 7 días seguidos | sí |
| **Filtros** | «Todos los partidos» | los 10 |
| **Centro de alertas** | no | sonidos y notificaciones por filtro |
| **Actualización** | 45 segundos | 15 segundos |
| **Dispositivos a la vez** | 1 | 2 |
| **Respuesta del soporte** | en 24 h | en 12 h |

| Plan | Precio | Al mes |
|---|---:|---:|
| Mensual | 16,99 € | 16,99 € |
| 6 meses | 79,99 € | 13,33 € |
| Anual | 129,99 € | 10,83 € |

**3 días de prueba** para una primera suscripción, sin cobro durante la prueba. Cancelación en un clic, sin gastos. IVA no aplicable, art. 293 B del código fiscal francés.

## Para desarrolladores y agentes de IA

Todo es de solo lectura, sin cuenta ni clave. Con Node 18 o posterior:

```bash
npx github:LuujnaFRA/AXION-SPORT today
npx github:LuujnaFRA/AXION-SPORT pressure https://axionsport.fr/match/lyon-marseille-1552854
```

| | | |
|:---:|---|---|
| <img src="../../assets/icons/courbe.svg" width="28" alt="" /> | **[Terminal](../developers.md#the-command)** | los partidos del día, los marcadores y la presión, con un comando |
| <img src="../../assets/icons/stats.svg" width="28" alt="" /> | **[JavaScript y TypeScript](../developers.md#the-javascript-client)** | un cliente sin dependencias, para Node y el navegador |
| <img src="../../assets/icons/agents.svg" width="28" alt="" /> | **[Asistentes de IA](../developers.md#the-mcp-server)** | un servidor MCP público, de solo lectura |
| <img src="../../assets/icons/partage.svg" width="28" alt="" /> | **[Tarjetas para compartir](../developers.md#shareable-cards)** | una imagen por partido, equipo, competición o jornada |
| <img src="../../assets/icons/video.svg" width="28" alt="" /> | **[Banner](../developers.md#the-live-banner)** | la presión en directo en un sitio o en OBS |

Ejemplos listos para ejecutar: [Node](../../examples/node), [Python](../../examples/python), [curl](../../examples/curl), [PowerShell](../../examples/powershell) y [HTML](../../examples/html).

Para conectar un asistente (Claude, Cursor, VS Code):

```json
{
  "mcpServers": {
    "axion-sport": { "type": "http", "url": "https://axionsport.fr/mcp" }
  }
}
```

Cuatro herramientas: programa del día con los marcadores, búsqueda de partidos terminados, resumen de presión de un partido, información del sitio.

| | |
|---|---|
| Presentación para asistentes | [/llms.txt](https://axionsport.fr/llms.txt) · [/llms-full.txt](https://axionsport.fr/llms-full.txt) |
| Guía en Markdown | [/guide.md](https://axionsport.fr/guide.md) |
| Ficha del servidor | [/.well-known/mcp/server-card.json](https://axionsport.fr/.well-known/mcp/server-card.json) |
| Banner para integrar | [/integrer](https://axionsport.fr/integrer/) |

El código de la aplicación y el cálculo de PRYVX siguen siendo propietarios.

## Novedades del 21 al 23 de diciembre de 2026

- **Una imagen para cada página**: partidos, previas, equipos, competiciones, enfrentamientos y jornadas tienen su tarjeta, para descargar o pegar en un sitio.
- **Banners y logos animados** en el perfil, reservados a AXION Pro. Las insignias siguen siendo gratuitas.
- **Matriz de marcadores y probabilidades**: 36 marcadores, los tres más probables y las medias de los dos equipos.
- **Estrictamente 5 o 10 partidos**: solo partidos oficiales, sin amistosos; si falta una estadística, el número de partidos medidos aparece junto a la cifra.
- **EV+**: el filtro de los equipos que pierden pero dominan tiene un nombre más corto y una regla pública.
- **Vídeo de inicio**: la visita completa en 2 min 22, en la aplicación real.
- **Seis idiomas** en la aplicación, la guía y las páginas de partidos.
- **Inicio y recorrido**: una portada más directa, un pago más sencillo y ayuda «?» donde surgen las preguntas.

[Notas de versión](https://axionsport.fr/patch)

## Documentación

La documentación detallada está en francés.

| Descubrir | Usar | Su cuenta | Comprender |
|---|---|---|---|
| [Funciones](../fonctionnalites.md) | [Guía de uso](../guide-utilisateur.md) | [Cuenta y perfil](../compte-et-profil.md) | [Tecnología](../technologie.md) |
| [Probabilidades](../probabilites.md) | [Guía y ayuda](../guide-et-aide.md) | [Niveles e insignias](../progression-et-badges.md) | [Privacidad y seguridad](../confidentialite-securite.md) |
| [Capturas](../captures.md) | [Preguntas frecuentes](../faq.md) | [Invitaciones](../parrainage.md) | [Plataformas](../plateformes.md) |
| [Páginas de partidos](../pages-des-matchs.md) | [Soporte](../support.md) | [Planes](../offres.md) | [Evolución](../evolutions.md) |

**Para ir más lejos** (en inglés o francés): [Desarrolladores](../developers.md) · [Arquitectura](../architecture.en.md) · [Kit de prensa](../presse.md) · [Contribuir](../../CONTRIBUTING.md)

## Contacto

[axionsport.fr/contact](https://axionsport.fr/contact) o [axion.momentum@gmail.com](mailto:axion.momentum@gmail.com). Un fallo de seguridad se comunica [en privado](../../SECURITY.md).

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/es/ouverture-dark.webp" /><img src="../../assets/readme/es/ouverture-light.webp" alt="AXION: la tarjeta de Real Madrid – Manchester City con su curva de presión y la matriz de 36 marcadores de Paris Saint-Germain – Marsella" width="100%" /></picture></a>

---

<sub>AXION mide lo que ocurre en el campo y estima probabilidades a partir de partidos ya jugados. Ningún resultado está garantizado.</sub>

<sub>© 2026 LUUJNARTS, Irigny, Francia · SIRET 108 406 885 00013. AXION, AXION SPORT y PRYVX son signos distintivos de LUUJNARTS. Los nombres y escudos de los clubes pertenecen a sus propietarios. Este repositorio presenta el servicio y no contiene su código fuente. [Licencia](../../LICENSE)</sub>
