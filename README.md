# tutulindojogos — PSP personal site

Site estático em HTML/CSS/JS, feito para GitHub Pages.

## Publicar
1. Extraia o ZIP.
2. Crie um repositório no GitHub.
3. Coloque `index.html`, `style.css` e `script.js` na raiz.
4. Vá em Settings → Pages.
5. Escolha `Deploy from a branch`, branch `main`, pasta `/ (root)`.
6. Salve e aguarde o GitHub Pages publicar.

## Imagem
A página usa a imagem pública do SCP-1471-A hospedada pelo TV Tropes:
https://static.tvtropes.org/pmwiki/pub/images/scp1471_a.jpeg

A imagem original do SCP-1471 é creditada a Tanagryph e licenciada sob CC-BY-SA; veja:
https://scp-wiki.wikidot.com/scp-1471

Se quiser garantir que o site continue funcionando mesmo se o host externo mudar, baixe uma cópia licenciada e substitua os três `src` dessa imagem por `assets/scp1471_a.jpeg`.

## Música
O site toca uma música de fundo depois do PRESS START (os navegadores só permitem áudio após um clique).
- A música fica em `assets/music.mp3` (use uma música que você tenha direito de usar).
- Se o arquivo não existir, toca um som ambiente gerado no navegador.
- Controles: botão △ do PSP, tecla M, ou o player na aba MUSIC.

## Controles
- Arraste o PSP para girar (ele só gira quando você mexe). Duplo clique ou □ para voltar.
- ◀ ▶ trocam de aba, × confirma, ○ volta para a tela inicial, △ liga/desliga a música.

## Fundo
O fundo é a foto `assets/bg.jpg` (em cinza, escurecida, com zoom lento) com pétalas caindo por cima. Para trocar, substitua o arquivo `assets/bg.jpg` (pode ser outro JPG).

## Nome da música
Se você usar `assets/music.mp3`, edite `TRACK` no começo da seção de música em `script.js` (título, artista e link). Sem o arquivo, a aba MUSIC mostra "ambient loop".

## Vita 3D
O site usa o modelo de PS Vita Slim (`assets/vita/`) com three.js carregado por CDN (precisa de internet).
Arraste para girar; clique nos botões do modelo (D-pad, △○×□, gatilhos L/R); duplo clique volta para a frente.
Confira a licença e os créditos do autor do modelo antes de publicar.

Importante: suba a pasta `assets` inteira (inclui `assets/vita/` e `assets/bg.jpg`) junto com index.html, style.css e script.js. Se o 3D falhar, aparece um aviso no canto da tela com o motivo e o site continua funcionando em tela plana.

## Botões
O guia no canto superior esquerdo mostra o que cada botão faz; SELECT (ou a tecla H) esconde/mostra o guia. START vai para a primeira aba e o botão PS volta para a tela inicial.

## Celular
Em telas com até 760px de largura o site abre numa versão adaptada: sem 3D (mais leve), com a tela grande e botões de toque (D-pad, △○×□, L/R, select/start/ps). Em computador e no celular deitado continua o Vita 3D.

## Tela de carregamento
Antes do Vita aparecer, uma tela de loading com a estrela angel girl mostra o progresso real (fontes, vídeo, modelo 3D e texturas). Tem tempo mínimo de ~2,4s e limite de 6s, então nunca trava. Para mudar as frases, edite `MSG` no começo de `script.js`.

## Estrela angel girl
`assets/angel-star.svg` é a bolinha da barra de volume e a ponta da barra de carregamento. Para trocar o desenho, substitua esse arquivo.

## Efeitos nos nomes
Os elementos com a classe `fx` (nomes do perfil, título inicial e título da música) têm bloom que respira, brilho que passa, glitch rápido e estrelinhas. Para tirar de um nome, remova `fx` do HTML.

## v2 — angel glass
Visual branco/vidro (sem rosa e sem corações): névoa perolada, halo, asas de penas (`assets/wings.svg`), borboletas de vidro, faixa de texto rolando, rastro de brilhos no mouse e onda de vidro no clique.
O volume fica numa barra de vidro fixa no rodapé (fora do Vita): roda do mouse sobre ela, ou teclas `+` e `-`.

## v7 — wallpaper novo, socials e troféus
- Wallpaper: `assets/bg.mp4` (sem áudio, o final escurece pro loop) e `assets/bg.jpg` (quadro dele, usado de reserva e nas polaroids). `?v=3` nos links evita cache do wallpaper antigo.
- Aba SOCIAL: Instagram, Discord (só copia `tutulindojogos`), Roblox e Steam.
- Aba TROPHIES: 6 troféus estilo PS Vita, aviso de vidro no canto, progresso salvo no navegador (botão "reset progress" zera).
- Brilho de cromo nos cartões, entrada em sequência e digitação no About.

## v7.1 — sem asas, Discord ao vivo, extras
- As asas (penas) atrás do Vita foram removidas.
- Atividade do Discord: cole seu ID em `DISCORD_ID` no `script.js` (instruções no comentário) e entre no servidor discord.gg/lanyard. O Profile passa a mostrar seu status e o que você está jogando/ouvindo.
- Parallax leve nas polaroids, saudação por horário e um troféu secreto (↑ ↑ ↓ ↓ ◀ ▶ ◀ ▶ ○ ×; no teclado, setas + B A).

## v7.2
- Wallpaper novo (foice com flores, sem áudio, loop sem corte) e polaroids recortadas nele.
- Aba CLIPS (galeria de edits/clipes): preencha `CLIPS` no `script.js`; enquanto estiver vazio a aba fica escondida.
- Dica do código secreto no guia de controles e no troféu "???".
- Pasta `discord-presence/`: script para mostrar o site como atividade no Discord (veja o LEIA-ME).

## v7.3
- 4 clipes na aba CLIPS (sem áudio, 960px, 30fps) em `assets/clips/`. Para adicionar mais, coloque o .mp4 e uma capa .jpg na pasta e inclua uma linha em `CLIPS` no `script.js`.

## v8 — polimento, player de clipes e correções
- **Botões que não funcionavam**: desde a v7.2 a linha da dica secreta (`?`) no guia de controles não tinha `data-lk`, e `legendFlash()` quebrava nela *antes* de a ação do botão rodar — por isso clicar nos botões do Vita 3D, no celular e as teclas pareciam "não ir". Corrigido.
- **Código secreto** (↑ ↑ ↓ ↓ ◀ ▶ ◀ ▶ ○ ×): agora todas as entradas (teclado, clique no Vita 3D, botões de toque) passam por `press()`, e o ○ e o × finais não saem da tela nem apertam nada. No teclado vale ↑↑↓↓←→←→ **B A** ou ↑↑↓↓←→←→ **Esc Enter**. Ao completar, explode um brilho na tela.
- **Volume**: a estrela agora fica exatamente na ponta da barra (a conta usa a mesma faixa de movimento da bolinha). Ícone de alto-falante com ondas (clique = mudo), dica flutuante com o número e mini equalizador.
- **Botão PS**: a home encolhe e some, anéis de vidro pulsam e a tela de bloqueio entra (relógio, estrela e título animados). **PRESS START** faz o inverso (a tela sobe e a home abre de dentro pra fora). O hover do PRESS START deixava o texto invisível — corrigido.
- **Clique nos botões do modelo 3D**: tenta as peças atrás da primeira e, se nenhuma for reconhecida, usa o botão mais próximo do clique; o cursor vira mãozinha em cima dos botões.
- **Aba CLIPS**: player próprio dentro da tela do Vita (sem os controles do Chrome), moldura cromada, barra com a estrela, ◀ ▶ trocam de clipe. Com o player aberto: ◀ ▶ pulam 5s, **L R** trocam de clipe, × toca/pausa, ○ fecha. Em `CLIPS` o campo opcional `dur` (segundos) aparece no cartão.

## v9 — angel lyrics ✦ (arquivos novos: `angel.css` e `angel.js`)
Tudo da v9 mora em dois arquivos separados, ligados no fim do `index.html`. Pra desfazer, apague os dois e as duas linhas (`<link>` e `<script>`) no index.
- **Letras animadas**: aparecem quando a música toca. Três lugares: a janela **lyrics.exe** (vidro + cromo, arrastável, minimiza com –, fecha com ×, duplo clique na barra também minimiza), **letras gigantes** contornadas atrás do Vita, e uma linha ao vivo na aba MUSIC. As palavras acendem uma a uma (karaokê). Clique na linha anterior/próxima pra pular a música até ela. Tecla **L** liga/desliga (quando fechada, sobra um botão ♪ lyrics). A posição da janela fica salva no navegador.
- **Colocar a letra da sua música**: abra `angel.js` e troque o texto de `LRC` no começo do arquivo. Formato `[minuto:segundo.centésimo] linha`. Sites como lrclib.net entregam nesse formato. As linhas que vêm no arquivo são só um exemplo original. Linha vazia = tela em branco.
- **Halo que pulsa com a música**: o halo, as letras gigantes e a janela reagem às notas graves. Só funciona publicado (GitHub Pages); abrindo o index.html direto do PC usa um pulso falso no tempo de `BPM` (também em `angel.js`).
- **Estrelas cadentes**: de vez em quando uma cruza o céu. Clique (ou tecla **W**) pra fazer um pedido ✦.
- **Troféus novos**: "sing along" (ouvir com as letras) e "make a wish" (pegar uma estrela cadente).
- Celular (até 760px): sem janela nem letras gigantes (a tela já é pequena); a letra aparece só na aba MUSIC.
- **Letra real (jeito fácil)**: baixe a letra sincronizada em formato `.lrc` (ex.: lrclib.net), salve como `assets/lyrics.lrc` e pronto, ela passa a valer no lugar do texto de exemplo (só funciona com o site publicado).
- **Sincronia**: se a letra estiver adiantada ou atrasada, aperte `[` (atrasa) ou `]` (adianta) para mudar 0,25s por toque; fica salvo. Para um ajuste fixo, mude `OFFSET` no `angel.js`.

## v10 — glam ✦ (mais leve, mais bonito)
Arquivos novos: `glam.css`, `glam.js`, `perf.css`, `perf.js` (+ `assets/bg_baked.mp4` e `assets/bg_mobile.mp4`). O resto está na seção "Vita 3D" do `script.js`.
**Desempenho**
- O feixe de luz (`.spot`) tinha blur gigante + blend-mode animado: era o maior peso do site. Agora usa máscara no lugar de blur.
- O vídeo de fundo já vem com o filtro "pintado" dentro do arquivo (`bg_baked.mp4`), sem `filter` CSS por frame. No celular carrega `bg_mobile.mp4` (480px, 24fps).
- O 3D só renderiza quando algo muda (como antes). Brilhos das estrelinhas são elementos CSS, não WebGL. O céu de pétalas roda a ~30fps.
- **Modo leve** automático: se o FPS ficar abaixo de ~45 logo após carregar, ou no celular, liga `body.lite` (sem blur/backdrop/efeitos de enfeite). Tecla **Q** liga/desliga (fica salvo).
**Visual**
- Iluminação do Vita: a base antiga + contraluzes azul-gelo/lilás e faixa de brilho na frente.
- **Painel de luz**: abra o site com `?tune` no final do endereço (ou aperte **T**) e ajuste brilho, reflexos, luzes e estrelinhas ao vivo; "copiar valores" copia os números pra você me mandar.
- Estrelinhas de brilho nos botões, no PS e nos cantos da tela do Vita.
- Fundo: estrelas halftone (estáticas), brilho perolado, adesivos y2k (estrelas cromadas, CD, anel de texto, códigos de barras).
- Removidas as letras gigantes atrás do Vita (a janela lyrics.exe e a linha na aba MUSIC continuam; tecla L).
- Pra desfazer: apague os 4 arquivos novos e as linhas deles no `index.html`.

## v10.1 — letra no celular
No celular (até 760px) a letra aparece numa pílula pequena de vidro em cima do botão de volume, com as palavras acendendo uma a uma e a linha antiga subindo enquanto a nova entra. Ela conta para o troféu **sing along**. Toque no ♪ da pílula para esconder/mostrar (fica salvo). A janela lyrics.exe continua só no computador.

## v12 — wow ✦ (arquivos `wow.css` e `wow.js`)
- **Aba selecionada legível**: a aba ativa (PROFILE, SOCIAL…) é uma pílula escura com texto branco (regra no fim do `glam.css`).
- **Sem brilho gigante**: a "ascensão" da v11 foi removida. Sobraram só detalhes pequenos.
- **Moodboard arrastável**: arraste as polaroids e os adesivos pela tela. A posição fica salva no navegador, duplo clique devolve uma ao lugar e **Shift+R** devolve todas.
- **Troca de aba**: anelzinho de luz, faíscas, uma linha varrendo o painel e o título "decodificando". Com a música ligada, toca um "plim" bem baixinho.
- **Cards e clips inclinam em 3D** seguindo o mouse.
- **Palavras secretas** (é só digitar com o site aberto): `psp`, `y2k` e `xoxo`.
- **Título da aba** muda pra "✧ come back ✧" quando você sai do site.
- Os sons seguem o volume do site e só tocam com a música ligada. Tudo desliga no modo leve (tecla Q) e com "reduzir movimento". Pra desfazer: apague `wow.css`, `wow.js` e as 2 linhas no `index.html`.

## v13 — lux ✦ (arquivos `lux.css` e `lux.js`)
- **Bolhas estilo PS Vita:** as abas viraram bolhas de vidro com brilho, flutuando; a ativa fica escura, maior e com anel pulsando. Mesmos botões de antes (teclado, L/R e toque continuam funcionando).
- **Aba GAMES:** capas dos jogos (da CDN da Steam) com horas jogadas, barra animada e "playing now / last played". Clique abre a página do jogo na Steam.
- **Integração com a Steam (precisa de backend, então usamos o GitHub Actions):**
  1. Seu perfil Steam precisa estar **Público**, incluindo "Detalhes do jogo" (Privacidade).
  2. Gere uma API key em https://steamcommunity.com/dev/apikey
  3. No GitHub: Settings → Secrets and variables → Actions → New secret: `STEAM_API_KEY` = sua chave.
  4. Suba `scripts/steam.mjs` e `.github/workflows/steam.yml` (o SteamID já está no arquivo). Rode em Actions → "atualizar steam" → Run workflow.
  5. Ele cria/atualiza `games.json` na raiz a cada 6h e o site lê sozinho. Sem `games.json` aparecem jogos de exemplo.
  Nunca coloque a API key no código do site: ela ficaria pública.
- **Contador de visitas:** no rodapé da tela, números rolando. Usa counterapi.dev (grátis, sem conta); conta 1x por sessão. Para zerar/trocar, mude `tutulindojogos-site/visits` em `lux.js`. Se o serviço cair, conta só no navegador de quem visita.
- v13.1: bolhas redesenhadas (vidro em camadas, ícones SVG, anel iridescente girando).
- Pra desfazer: apague `lux.css`, `lux.js`, o botão/seção `games` e as 2 linhas no `index.html`.
