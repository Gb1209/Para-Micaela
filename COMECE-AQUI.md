# 💌 Comece por aqui

Este site já está **pronto e funcionando**. Você só precisa fazer 3 coisas:

1. Colocar seu número de WhatsApp
2. Revisar os textos (já estão personalizados com a história de vocês)
3. Publicar na internet e mandar o link

Tempo estimado: **15 a 20 minutos**. Não precisa saber programar.

---

## O que já está feito

| Parte | O que faz |
|---|---|
| **Capa** | Tela inicial com o nome dela e animação de abertura |
| **Nossa história** | Linha do tempo: desde chicos → Cassino/RS → agora |
| **Lista** | "Cosas que me gustan de vos" — 8 cartões que abrem ao tocar |
| **Quiz** | "Esto o aquello" — 6 perguntas com resposta carinhosa em cada opção |
| **Perguntas** | Ela responde no celular e manda tudo pra você por WhatsApp |
| **Carta** | Carta que fica "selada" até ela tocar em abrir |
| **Final** | Coração que solta confete e revela uma mensagem secreta |
| **Saudade** | Mensagem fofa no fim + pergunta "¿me extrañás?" com botão **No** que foge |
| **Extras** | Funciona offline, dá pra "instalar" na tela inicial, vibração |

Tudo em espanhol, feito pra celular, e **sem servidor ou banco de dados**.
As respostas dela ficam salvas no celular dela e são enviadas por WhatsApp.

---

## 1. Ver como está agora (no seu computador)

Dê **dois cliques** no arquivo `index.html`.

Ele abre no seu navegador. Pra ver como fica no celular:

- Aperte `F12` (abre as ferramentas)
- Clique no ícone de **celular** no canto superior esquerdo
- Escolha um modelo, tipo *iPhone 12*

---

## 2. Colocar seu número e revisar os textos

**Todos os textos ficam em um único arquivo:**

```
js/conteudo.js
```

Abra com o **Bloco de Notas** (botão direito → Abrir com → Bloco de Notas)
ou, se tiver, o **VS Code**.

### Regras de ouro (importante)

- Troque **só o que está entre aspas** `"assim"`.
- **Não apague as aspas** e **não apague as vírgulas** do final das linhas.
- Se quiser usar aspas dentro do texto, use aspas simples: `'assim'`.
- Depois de salvar, dê `Ctrl + Shift + R` no navegador pra ver atualizado.

### O que vale a pena mudar agora

**a) Seu WhatsApp (o mais importante)**

```js
whatsapp: "",
```

Coloque **só números**, com código do país:

| País | Formato | Exemplo |
|---|---|---|
| Brasil | 55 + DDD + número | `"5551999999999"` |
| Uruguai | 598 + número | `"59891234567"` |
| Argentina | 549 + DDD + número | `"5491123456789"` |

Enquanto estiver vazio, o botão de WhatsApp fica escondido (só aparece "copiar respostas").

**b) Ajustar a história**

```js
historia: {
  ...
  itens: [
    { quando: "Desde chicos", titulo: "...", texto: "..." },
```

Troque os títulos e textos pelos seus detalhes (o nome da praia, algo que aconteceu,
uma frase que ela disse). Quanto mais específico, melhor.

**c) A lista de coisas que você gosta nela**

```js
{
  emoji: "👀",
  titulo: "Tu mirada",
  texto: "Hay una forma en que me mirás que me desarma..."
},
```

Pode ter quantos itens quiser. Cada um termina com `},` (chave, vírgula) — menos o
último, que termina só com `}`.

**d) A carta** — cada linha entre aspas é um parágrafo:

```js
paragrafos: [
  "Si llegaste hasta acá, gracias. En serio.",
  "Outro parágrafo aqui…"
],
```

**e) O quiz** — cada opção tem a resposta que aparece quando ela toca:

```js
{ texto: "Playa", resposta: "Ya sabemos que la playa nos sienta bien." },
```

**f) A parte da saudade (final do site)**

```js
saudade: {
  pergunta: "¿Vos también me extrañás?",
  ...
```

Ali estão a mensagem fofa, a pergunta e as duas respostas: o texto de quando ela
aperta **Sí**, a provocação que aparece depois de algumas tentativas de clicar em
**No** (`provocacao`) e quantas tentativas até ela aparecer (`fugasParaProvocar`).

---

## 3. Publicar na internet (grátis e permanente)

Duas opções boas:

| | GitHub Pages | Netlify |
|---|---|---|
| Custo | Grátis | Grátis |
| Validade | Permanente, preso à sua conta | Permanente enquanto a conta existir |
| Link | `seuusuario.github.io/para-micaela` | `nome-do-site.netlify.app` |
| Facilidade | Média (upload pelo site) | Muito fácil (arrastar pasta) |
| Bônus | histórico de versões | publicação em 30 segundos |

Se você quer "postar e esquecer", **GitHub Pages**. Se quer o caminho mais rápido
hoje, **Netlify**.

### Opção A — GitHub Pages (permanente)

Não precisa instalar nada: dá pra fazer tudo pelo site do GitHub.

1. Crie uma conta grátis em **github.com** (pode entrar com Google).
2. Clique em **New repository**.
   - Nome: `para-micaela`
   - Marque **Public**
   - **Não** marque "Add a README"
   - Clique em **Create repository**
3. Na página que abrir, clique em **uploading an existing file**.
4. Abra a pasta do projeto no Windows e selecione **todos os arquivos e as duas pastas**
   (`index.html`, `css`, `js`, `icone-180.png`, `icone-192.png`, `icone-512.png`,
   `manifest.webmanifest`, `sw.js`, `robots.txt`) e arraste pra dentro da página.
   - O `COMECE-AQUI.md` e o `_preview.html` não precisam ir.
5. Clique em **Commit changes**.
6. Vá em **Settings** (engrenagem no topo do repositório) → **Pages** (menu da esquerda).
7. Em **Source**, escolha **Deploy from a branch**. Em **Branch**, escolha **main** e
   **/ (root)**. Clique em **Save**.
8. Espere 1 a 2 minutos e atualize a página. Vai aparecer o link:
   `https://seuusuario.github.io/para-micaela/`
9. Abra no celular. Pronto — fica no ar pra sempre.

**Pra atualizar depois:** entre no repositório → **Add file** → **Upload files** →
arraste os arquivos alterados → **Commit changes**. Em ~1 minuto o site atualiza.

> O repositório é público e mostra o código pra quem entrar no seu perfil do GitHub.
> Nada demais (são só textos e cores), mas não coloque dados sensíveis.

### Opção B — Netlify Drop (mais rápido)

1. Abra **https://app.netlify.com/drop** no navegador do computador.
2. Faça login com o **Google** (grátis, sem cartão).
3. Abra a pasta do projeto no Windows.
4. **Arraste a pasta inteira** (a pasta `Projeto Padrão`, não o `index.html`) para a
   área que diz *"Drag and drop your site folder here"*.
5. Espere uns 15 segundos. Vai aparecer um link tipo
   `https://random-name-123456.netlify.app`.
6. Pra deixar bonito: **Site configuration** → **Change site name** →
   `para-micaela` ou `micaela-surpresa`.
7. Teste no celular e mande pra ela.

**Pra atualizar depois:** **Deploys** → arraste a pasta de novo. O link não muda.

---

## 4. Antes de mandar pra ela — checklist

- [ ] O nome está certo (`Micaela`)
- [ ] A história está com os detalhes reais de Cassino
- [ ] A lista tem coisas **específicas** (nada genérico)
- [ ] A carta tem a sua voz
- [ ] O número do WhatsApp está preenchido e testado
- [ ] Abri o link **no celular** e testei: capa → história → cartões → quiz →
      perguntas → carta → coração
- [ ] Testei o botão do WhatsApp e a mensagem chegou pra mim mesmo
- [ ] Abri o link pelo navegador do WhatsApp/Instagram (é por ali que ela vai clicar)

---

## 5. Coisas boas de saber

**O site é público.** Qualquer pessoa com o link consegue abrir. Não coloque
informação sensível (endereço, documentos). Já está configurado pra **não aparecer
no Google** (`robots.txt` + `noindex`).

**Design responsivo.** Feito primeiro pra celular e testado de 320px até desktop.

**Sem custo.** GitHub Pages e Netlify são grátis, com HTTPS, sem prazo. O único gasto
possível seria um domínio próprio tipo `micaela.com` (~R$ 40/ano) — não é necessário.

**"Instalar" no celular.** Ela pode abrir o link e escolher *"Adicionar à tela de
início"* — vira um ícone com coração, quase um app.

**Respostas salvas.** Se ela responder as perguntas e fechar, tudo continua salvo
no aparelho dela.

---

## 6. Se der problema

| Problema | Solução |
|---|---|
| Textos não mudaram | Salvou o arquivo? Deu `Ctrl + Shift + R`? |
| Site quebrou / tela branca | Falta vírgula ou aspas no `conteudo.js`. Volte a última mudança. |
| Botão do WhatsApp não aparece | Preencha `whatsapp: "5551..."` (só números) |
| Link não abre no celular | Confira se copiou o link inteiro, com `https://` |
| GitHub Pages deu 404 | Espere 2 min; confira se o `index.html` está na raiz do repositório |
| Quero mudar as cores | No `css/estilo.css`, mude `--rosa`, `--lilas` e `--noite` no topo |

---

Feito com calma. Boa sorte com a Micaela. 💗
