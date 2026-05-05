# Conan Gray — Stream Tracker
**by @conangraybrasil**

App PWA para rastrear streams das músicas do Conan Gray no Spotify, com atualização automática diária via kworb.net.

## Como subir no Netlify

1. Acesse https://app.netlify.com e faça login (ou crie uma conta grátis)
2. Clique em **"Add new site" → "Deploy manually"**
3. Arraste a **pasta `conan-streams`** inteira para a área de upload
4. Aguarde o deploy (leva ~1 minuto)
5. Seu site estará no ar em um link tipo `https://nome-aleatorio.netlify.app`

## Como instalar no celular (Android)

1. Abra o link do site no **Google Chrome**
2. Toque nos **3 pontinhos** → "Adicionar à tela inicial"
3. Confirme — o app aparece na tela inicial!

## Como instalar no celular (iPhone)

1. Abra o link no **Safari**
2. Toque no botão de **compartilhar** (quadrado com seta ↑)
3. "Adicionar à Tela de Início"

## Como funciona o sync automático

- Ao abrir o app, ele chama automaticamente `/.netlify/functions/streams`
- Essa função busca os dados atualizados do kworb.net
- Os streams são atualizados uma vez por dia automaticamente
- Você também pode forçar a atualização tocando no botão **↻ Sync**

## Estrutura do projeto

```
conan-streams/
├── index.html                  ← App principal (PWA)
├── netlify.toml                ← Configuração do Netlify
├── netlify/
│   └── functions/
│       └── streams.js          ← Função que busca os dados
└── README.md
```
