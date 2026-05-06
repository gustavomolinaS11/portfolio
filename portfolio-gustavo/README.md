# Gustavo Salton | Developer Hub

Portfólio pessoal e profissional em HTML, CSS e JavaScript puro para apresentar Gustavo Molina Salton como profissional de Tecnologia da Informação, Assistente de TI Jr / Técnico de TI e desenvolvedor em evolução.

## Objetivo

Criar um portfólio com identidade de "Developer Hub": um painel pessoal de carreira que mistura dashboard tecnológico, terminal de automações e referências sutis a videogames, mantendo leitura profissional.

## Tecnologias usadas

- HTML5 semântico
- CSS3
- JavaScript puro
- LocalStorage
- Intersection Observer API
- Clipboard API
- CSS animations

## Estrutura de pastas

```text
portfolio-gustavo/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   └── projects.js
└── assets/
    ├── img/
    ├── icons/
    └── curriculo/
```

## Funcionalidades

- Header fixo com navegação por seções
- Animação de LED na linha inferior do header
- Menu responsivo com botão hambúrguer
- Tema claro e escuro com persistência em LocalStorage
- Hero com card visual de perfil
- Player Profile com nível calculado pela idade
- Barra de XP com progresso até o próximo aniversário
- Dashboard pessoal com partículas discretas e hover nos cards
- Seção sobre Gustavo com efeito de digitação
- Timeline de jornada profissional com animação ao rolar
- Cards de skills por categoria
- Filtro de projetos por categoria
- Modal com detalhes dos projetos
- Automation Runtime com logs animados
- Botão para copiar e-mail
- Scroll suave
- Animações leves ao rolar
- Destaque automático do menu conforme a seção ativa

## Assets

O Player Profile está preparado para carregar o Octocat em:

```text
assets/img/octocat.png
```

Se a imagem ainda não existir, o layout usa um fallback visual com as iniciais `GS`.

## Como executar localmente

Abra o arquivo `index.html` diretamente no navegador.

Também é possível usar uma extensão como Live Server, mas não é obrigatório. O projeto não depende de frameworks, bibliotecas externas ou servidor local.

## Como hospedar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todos os arquivos da pasta `portfolio-gustavo` para o repositório.
3. Acesse `Settings > Pages`.
4. Em `Build and deployment`, selecione a branch `main`.
5. Escolha a pasta `/root`.
6. Salve e acesse o link gerado pelo GitHub Pages.

## Próximos refinamentos sugeridos

- Substituir os links e contatos temporários pelos dados reais.
- Adicionar currículo real em PDF dentro de `assets/curriculo/`.
- Colocar o arquivo real do Octocat em `assets/img/octocat.png`.
- Criar capturas dos projetos ou mockups próprios.
- Ajustar contraste fino e ritmo visual após testar em telas reais.
