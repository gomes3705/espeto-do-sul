# Espeto do Sul — site institucional

Site oficial da rede de churrascarias **Espeto do Sul**, em Aracaju (SE): três unidades, rodízio, cardápios e atalhos de contato.
Projeto estático (HTML, CSS e JavaScript puro, sem build), pensado para carregar rápido no celular e ser editado por um único arquivo de dados.

> **Status:** primeira versão no ar. Faltam fotos originais, vídeos do rodízio e alguns cardápios (veja [Conteúdo pendente](#conteúdo-pendente)).

## Destaques

- **Entrada animada:** logo em anel de luz, barra "Acendendo a brasa…" e botão "Clique para entrar" (uma vez por sessão; ignorada para quem prefere movimento reduzido).
- **Vídeo de fundo** em loop, mudo e já embaçado nos arquivos (sem filtro em tempo real, leve no celular), com camada preta semitransparente. Versão vertical para celular e horizontal para computador.
- **Cards das unidades** com foto, endereço, serviços, horários e botões Ligar / WhatsApp / Como chegar (Google Maps). Borda com luz girando nas cores da marca.
- **Cardápio em abas** por unidade e por categoria, uma categoria por vez.
- **Navegação:** menu lateral de seções no computador; barra inferior no celular; logo leva ao início.
- **SEO e acessibilidade:** dados estruturados (`Restaurant`) gerados a partir das unidades, atalho "Ir para o conteúdo", foco visível, textos alternativos, `prefers-reduced-motion`.

## Identidade visual

| Item | Valor |
|---|---|
| Cores (do logo) | preto `#0e0908`, vermelho `#b3121a`, amarelo `#f2ac1c`, branco `#f4efe6` |
| Títulos | Barlow Condensed (itálico, 800), ecoa as letras inclinadas do logo |
| Texto | Barlow |
| Motivo | diagonais e faixa inclinada do logo (faixa de serviços, recortes, subtítulo do hero) |
| Cantos | arredondados nos cards, botões e abas |

As cores e fontes estão no topo de `css/style.css` (`:root`).

## Estrutura

```
index.html          página única
css/style.css       estilos
js/data.js          TODOS os dados editáveis (unidades, horários, WhatsApp, cardápio, fotos, galeria)
js/main.js          lógica: cards, cardápio, entrada, navegação, vídeo, SEO
assets/img/         logo, fotos das unidades, posters do vídeo, galeria
assets/video/       espeto-hero.mp4 (horizontal) e espeto-hero-vertical.mp4 (celular)
docs/               logo original e dados antigos (Farolândia, unidade fechada)
vercel.json         cabeçalhos e URLs limpas na Vercel
```

## Rodar localmente

```bash
npm run dev        # usa npx serve
```

Ou abra a pasta no VS Code e use a extensão **Live Server**. Também funciona abrindo `index.html` direto no navegador.

## Publicar na Vercel

1. Em [vercel.com](https://vercel.com), **Add New → Project** e importe este repositório.
2. Framework Preset **Other**, sem comando de build, diretório de saída vazio (raiz).
3. Cada `git push` na `main` publica de novo.

### Domínio .com.br

1. Registre em [registro.br](https://registro.br) (precisa de CPF/CNPJ da empresa).
2. Vercel → Project → Settings → Domains: adicione `dominio.com.br` e `www.dominio.com.br` e aponte o DNS como indicado.
3. Com o domínio no ar, adicione no `<head>`: `<link rel="canonical">`, `og:url`, `og:image` (1200×630) e um `sitemap.xml`.

## Como atualizar o conteúdo (tudo em `js/data.js`)

| O que | Onde |
|---|---|
| Foto de cada unidade | `foto: "assets/img/unidade-xxx.jpg"` em `UNIDADES` |
| WhatsApp de uma unidade | `whatsapp: {confirmado:true, numero:"55799..."}` |
| Horários | `horarios` e `horariosConfirmados` |
| Cardápio | `CARDAPIO` (item no formato `"nome\|descrição\|preço"`; preço vazio oculta o valor; nova aba = novo objeto) |
| Foto da seção Sobre | `SITE.fotoSobre` |
| Galeria do Instagram | `GALERIA` (até 8 itens) |

Preço, dias e itens inclusos do rodízio (carnes, buffet e sobremesa) estão em `index.html` (seção `#rodizio`).

## Vídeo de fundo

Arquivos em `assets/video/` (mantenha os nomes) e posters em `assets/img/hero-poster*.jpg`.
Para deixar o vídeo mais ou menos visível, mude a transparência do preto em `css/style.css`: `.fundo .vel{background:rgba(0,0,0,.42)}` (menor = mais vídeo).
Receita (ffmpeg) para gerar a partir de um original, com recorte, loop suave e embaçado:

```bash
ffmpeg -i original.mp4 -an -filter_complex "[0:v]crop=720:405:0:420,scale=1280:720,gblur=sigma=9:steps=2,trim=start=1:end=7.8,setpts=PTS-STARTPTS,fps=30,split[a][b];[a]trim=start=0.7,setpts=PTS-STARTPTS[m];[b]trim=end=0.7,setpts=PTS-STARTPTS[h];[m][h]xfade=transition=fade:duration=0.7:offset=5.4,format=yuv420p[v]" -map "[v]" -c:v libx264 -crf 27 -movflags +faststart espeto-hero.mp4
```

## Conteúdo pendente

- [ ] Fotos originais em alta resolução das 3 unidades (as atuais têm cerca de 500 px)
- [ ] Fotos dos pratos (quentinha, buffet, quilo, self-service, prato feito/executivo) e do salão
- [ ] Fotos e vídeos do rodízio
- [ ] Logo em tamanho grande ou vetor
- [ ] Cardápio de São José e Santa Lúcia
- [ ] WhatsApp de unidades que ainda não o usam, link do Google Maps de cada unidade
- [ ] Confirmar: marmita/buffet em São José e Santa Lúcia; preço do kg e do self-service no Aruana
- [ ] Domínio .com.br

## Histórico

- A unidade **Farolândia fechou** e foi removida. Os dados antigos (incluindo o cardápio noturno e o rodízio de jantar) ficaram em `docs/arquivo-data-com-farolandia.js`, que não é carregado pelo site.

## Antes de divulgar

- Testar em celular real (iPhone e Android) e rodar o Lighthouse.
- Conferir telefones, endereços e horários com a gerência.
