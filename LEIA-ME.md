# Página de apresentação da TRENA

Página simples, sem instalação: abra `index.html` no navegador.

## Quando o sistema for publicado

Abra `config.js` e troque o endereço pelo do sistema. Todos os botões mudam juntos.

```js
const ENDERECO_DO_SISTEMA = 'https://endereco-do-sistema';
```

Até lá, os botões abrem `http://localhost:4311`, que só funciona neste computador e com a TRENA ligada (`Abrir TRENA.bat`).

Depois de publicar esta página, troque também em `index.html` o `imagens/compartilhar.jpg` da linha `og:image` pelo endereço completo da imagem. Sem isso, o WhatsApp e o Instagram podem não mostrar a imagem do link.

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Textos da página |
| `pagina.js` | Textos das cinco etapas e a troca de telas |
| `estilos.css` | Cores e tamanhos |
| `config.js` | Endereço do sistema |
| `imagens/` | Téo e telas do sistema, com dados fictícios |
| `fontes/` | DM Sans e Manrope |
