## Conteúdo

- [Conteúdo](#conteúdo)
- [Introdução](#introdução)
- [Demonstração](#demonstração)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Aprendizados](#aprendizados)
- [Licença](#licença)
- [Contato](#contato)

## Introdução

O _ProcuraCep_ é um projeto web que permite ao usuário buscar informações detalhadas de um CEP (Código de Endereçamento Postal) brasileiro utilizando a API gratuita _ViaCEP_.

Com uma interface simples e intuitiva, o usuário pode inserir um CEP válido e obter rapidamente dados como **logradouro**, **bairro**, **cidade** e outros dados associados a esse CEP.

## Demonstração

<p align="center">
  <img src="./assets/demo.png" alt="Demonstração do projeto" />
</p>

> Interface do projeto.

## Tecnologias Utilizadas

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **Tailwind CSS**
- **Daisy UI**

## Aprendizados

- **Daisy UI**
  - Uma biblioteca de componentes para Tailwind CSS que facilita a criação de interfaces bonitas e responsivas.
- **Tailwind CSS**
  - Framework CSS utilitário que permite estilizar diretamente no HTML, proporcionando maior agilidade no desenvolvimento.
- **Manipulação do DOM**
  - Desabilitação e habilitação de botões ao fazer a pesquisa do CEP.
  - Limpeza de campos após a pesquisa.
  - Exibição de mensagem padrão quando não houver algum dado da API.
- **Fetch API**
  - Jeito moderno de fazer requisições _HTTP/HTTPS_ com javascript.
- Validação de Formulários.
  - Métodos para validações com mensagens de erro e sucesso personalizadas.
  - Utilização de _expressões regulares (regex)_ para garantir que o CEP inserido esteja no formato correto.
- **Tratamento de Erros**
  - Utilização do `try/catch/finally` para garantir que a aplicação não quebre.
  - Implementação de diferentes tipos de alertas (`sucesso`, `erro`, `informação`, `aviso`) para melhorar a comunicação com o usuário.
- **Acessibilidade**
  - Uso de atributos _ARIA_ para melhorar a acessibilidade da aplicação.
- **Mobile First**
  - Desenvolvimento da aplicação priorizando a experiência em dispositivos móveis.

## Licença

Este projeto está sob a licença **MIT**, você é livre para **usar**, **modificar** e **distribuir** este código, **desde que mantenha os créditos originais**, consulte o arquivo [LICENSE](./LICENSE) para mais informações.

## Contato

Entre em contato comigo através das redes sociais:

- [**Linkedin**](https://www.linkedin.com/in/paulopbi/)
- [**Github**](https://github.com/paulopbi)
