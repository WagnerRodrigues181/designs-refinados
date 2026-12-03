# Kit de prospecção — fechar o 1º cliente HOJE

## 0. Antes de mandar a primeira mensagem (15 min)

- [ ] Em `config.js`: troque o `whatsapp` pelo seu número (ex.: `5532999998888`) e confira o `instagram`.
- [ ] Faça o deploy no Vercel (passo a passo no `README.md`).
- [ ] Abra o link no celular e toque em um botão verde para testar se o WhatsApp abre com a mensagem pronta.
- [ ] Peça para a Mirian **uma frase de depoimento** (ela já está satisfeita, é só pedir). Cole em `config.js` → `depoimento.texto`. Prova social real é o gatilho que mais converte.
- [ ] Peça também a autorização dela para mostrar o catálogo como portfólio (é praxe, mas é bom ter o "ok" por escrito).

## 1. O link personalizado (sua arma secreta)

Adicione `?para=` + o nome do negócio no fim do link:

```
https://designs-refinados.vercel.app/?para=Doces%20da%20Ana
```

A página abre com **"Olá, Doces da Ana! Preparei esta página para te mostrar…"** e todos os botões do WhatsApp já levam o nome da loja na mensagem.
Espaço vira `%20` (ou só use `+`: `?para=Doces+da+Ana`).

A pessoa sente que você preparou algo só pra ela — e preparou mesmo.

## 2. Onde achar clientes (em ordem de rapidez)

1. **Seus contatos do WhatsApp e o "boca a boca" do bairro** — confeiteiras, salgadeiras, marmitas, quem vende bolo de pote.
2. **Instagram**: pesquise `confeitaria + [sua cidade]`, `doces + [bairro]`, `bolo personalizado + [cidade]`, e as hashtags `#confeitaria[cidade]`, `#docesgourmet[cidade]`. Siga quem tem entre 300 e 5 mil seguidores e posta foto boa, mas **manda preço por direct** ou tem "orçamento no WhatsApp" na bio — essas são as clientes ideais.
3. **Grupos de Facebook/WhatsApp do bairro** e feirinhas.
4. **Google Maps**: "confeitaria" perto de você → veja quem não tem cardápio nas fotos.

Meta realista para hoje: **20 a 30 mensagens personalizadas**, 1 a 1. Nada de mensagem em massa.

## 3. Roteiros de mensagem

> Regra de ouro: elogie algo **específico** dela, mostre que você entende o problema, e peça um passo pequeno (não peça a venda de cara).

### A) Primeira mensagem — direct do Instagram

```
Oi, [Nome]! Tudo bem? Vi o bolo de [tema que ela postou] aqui no seu perfil, ficou lindo demais 😍

Eu sou designer aqui de [cidade/bairro] e acabei de entregar um catálogo digital para a Mirian Quitutes — aquele PDF bonito que a cliente recebe no WhatsApp com todos os bolos, doces e preços organizados.

Fiz uma página rapidinha pra te mostrar como ficou: [LINK ?para=NomeDaLoja]

Se quiser, faço a capa do seu de graça, só pra você ver como ficaria com a sua marca. Topa?
```

### B) Primeira mensagem — WhatsApp (contato que você já conhece ou indicação)

```
Oi, [Nome]! Aqui é o [Seu nome] 😊 [Fulana] me falou dos seus doces!

Tô fazendo cardápios digitais para confeitarias e entreguei esse aqui essa semana para a Mirian Quitutes 👇
[anexe o PDF]

Preparei uma página com os detalhes pra você: [LINK ?para=NomeDaLoja]

Entrego em até 48h e você só paga metade pra começar. Quer que eu faça a capa do seu de presente pra você ver como fica?
```

### C) Quando ela responde "que lindo!" / "quanto custa?"

```
Que bom que gostou! 🥰

O mais pedido é o Completo (igual ao da Mirian): até 12 páginas, versão pro Stories e capa de destaque, por R$ 247 — metade agora no Pix e metade só quando você aprovar. Fica pronto em até 48h.

Com Natal chegando, dá tempo de você já mandar pras clientes antes do pico das encomendas.

Quer que eu reserve uma das vagas dessa semana pra você? Me manda suas fotos e a lista de preços do jeito que estiver, que eu organizo tudo.
```

### D) Follow-up (24h depois, se ela não responder)

```
Oi, [Nome]! Passando rapidinho: fiz um rascunho da capa do seu cardápio, olha só 👇
[imagem da capa]
Se curtir, consigo te entregar o completo até [dia]. Ainda tenho [X] vaga essa semana 😊
```

> A capa você faz comigo (Claude) em poucos minutos a partir do Instagram dela. Esse "presente" é o gatilho da **reciprocidade** — é o que mais fecha venda.

### E) Último follow-up (3 dias depois) — e depois para

```
Oi, [Nome]! Última mensagem pra não te incomodar 🙏 Minhas vagas de lançamento vão até [data]. Se fizer sentido pra você agora ou mais pra frente, é só me chamar. Sucesso nas encomendas de fim de ano! 🎄
```

## 4. Respostas para objeções

| Ela diz | Você responde |
|---|---|
| "Tá caro" | "Entendo! Uma encomenda de bolo de 30 fatias já paga o cardápio inteiro, e ele vai trabalhar pra você o ano todo. Se preferir começar menor, o Essencial sai por R$ 147." |
| "Vou pensar" | "Claro! Pra te ajudar a decidir, posso fazer a capa de graça e te mandar hoje? Sem compromisso nenhum." |
| "Não tenho fotos boas" | "As da Mirian foram tiradas no celular 😉 Eu trato a luz e o recorte. Me manda as que tiver." |
| "Não tenho tempo agora" | "Você só precisa me mandar as fotos e os preços (pode ser áudio ou foto do caderno). Leva uns 10 minutos — o resto é comigo." |
| "Já tenho cardápio" | "Que ótimo! Posso dar uma olhada? Às vezes um ajuste no visual ou uma versão para Stories já aumenta bastante as encomendas." |

## 5. Ao fechar

1. Mande a chave Pix e peça os 50%.
2. Peça: logo (ou @ do Instagram), fotos, lista de produtos com preços, regras (pedido mínimo, sinal, entrega), telefone e @.
3. Combine o horário exato da entrega (48h a partir de quando receber tudo).
4. Atualize `vagasRestantes` no `config.js` (escassez **verdadeira** sempre).
5. Depois de entregar: peça depoimento + autorização para usar no portfólio. Cada cliente novo vira prova social para o próximo.

## 6. Promessas que o site faz (cumpra todas)

- Entrega em até 48h a partir do recebimento das informações + sinal.
- 50% para começar, 50% só após aprovação.
- Se não gostar da 1ª versão, refaz o layout do zero sem custo.
- Pequenas alterações de texto/preço grátis nos primeiros 30 dias.
- Máximo de projetos por semana conforme `vagasPorSemana`.
- Preço de lançamento até a data de `ofertaAte` (quando passar, suba o preço ou mude a data com honestidade — nunca "reinicie" o contador).

Se alguma dessas não servir pra você, edite o texto no `index.html` antes de divulgar.
