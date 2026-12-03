# Designs Refinados — site promocional

Landing page para vender cardápios e catálogos digitais para confeitarias e pequenos negócios.
HTML, CSS e JS puros: nada para instalar, nada para compilar.

## Personalizar (5 minutos)

Edite **só o `config.js`**:

- `whatsapp` → seu número com DDI e DDD (**obrigatório antes de divulgar**)
- `instagram`, `nome`, `marca`
- `vagasPorSemana` / `vagasRestantes` → escassez real, atualize ao fechar clientes
- `ofertaAte` → data de fim do preço de lançamento (contador regressivo)
- `pacotes` → nomes, preços e itens
- `depoimento.texto` → cole a frase real da Mirian (o bloco só aparece quando preenchido)
- `capaGratis` → liga/desliga a oferta de capa grátis

## Publicar no Vercel

1. Acesse vercel.com → **Add New → Project** → importe o repositório `designs-refinados`.
2. Framework Preset: **Other**. Não precisa de build command. Clique em **Deploy**.
3. Se o domínio final não for `designs-refinados.vercel.app`, troque as URLs de `og:image` e `og:url` no `<head>` do `index.html` (é o que faz a prévia bonita do link no WhatsApp).

Cada `git push` atualiza o site automaticamente.

## Link personalizado por cliente

```
https://SEU-DOMINIO/?para=Doces+da+Ana
```

Mostra uma saudação com o nome do negócio e coloca o nome na mensagem pronta do WhatsApp.

## Kit de vendas

Roteiros de mensagem, follow-ups e respostas para objeções: [`docs/kit-prospeccao.md`](docs/kit-prospeccao.md)
(a pasta `docs/` não é publicada no site).

## Estrutura

```
index.html            página
styles.css            visual
script.js             interações (galeria, calculadora, contador, links do WhatsApp)
config.js             tudo que você personaliza
assets/og-image.jpg   prévia do link em redes sociais
assets/portfolio/     páginas do catálogo da Mirian Quitutes
```
