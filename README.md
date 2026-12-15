# 🌿 Controle de Produção – Frontend

Interface web do sistema **Controle de Produção**, desenvolvido para auxiliar no gerenciamento e acompanhamento da produção de uma clínica.

O projeto tem como objetivo oferecer uma interface intuitiva, organizada e responsiva para gerenciamento de pacientes, profissionais e atendimentos, além de permitir o acompanhamento dos indicadores de produção.

## 🎯 Objetivo

Desenvolver uma aplicação frontend integrada a uma API REST construída com Java e Spring Boot, permitindo o acesso às funcionalidades do sistema por meio de uma interface web.

## 🖥️ Funcionalidades previstas

- **Autenticação:** acesso ao sistema por meio de login.
- **Dashboard:** visualização dos indicadores de produção.
- **Pacientes:** cadastro, consulta e gerenciamento de pacientes.
- **Profissionais:** cadastro, consulta e gerenciamento de profissionais.
- **Atendimentos:** registro dos atendimentos realizados.
- **Relatórios:** acompanhamento da produção por período, profissional e especialidade, conforme os dados disponibilizados pela API.

## 📊 Dashboard

O dashboard será a primeira página exibida após a autenticação.

Os indicadores serão alimentados progressivamente conforme os registros realizados no sistema, permitindo acompanhar a produção semanal e mensal.

Quando ainda não houver registros, a interface apresentará um estado inicial sem dados de produção.

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript
- API REST
- Java e Spring Boot (backend)
- JWT (autenticação)

## 🎨 Identidade visual

O projeto utiliza uma paleta de cores inspirada em tons de verde e areia:

| Cor | Código |
|---|---|
| Verde-escuro | `#174C3C` |
| Verde | `#39836A` |
| Verde-claro | `#E6EFE9` |
| Areia | `#F8F7F1` |
| Dourado | `#D5B77A` |

## 📁 Organização do projeto

```text
controle-producao-frontend/
│
├── index.html
├── assets/
├── links/
├── js/
├── css/
└── README.md
```

## 🔗 Integração com o Backend

O frontend será integrado ao backend do Controle de Produção, desenvolvido em Java com Spring Boot.

A comunicação ocorrerá por meio de requisições HTTP à API REST, respeitando os endpoints, DTOs, regras de negócio e mecanismos de autenticação existentes.

## 🚧 Status do projeto

**Em desenvolvimento.**

A estruturação da interface e a implementação das funcionalidades serão realizadas progressivamente, seguidas pela integração com a API e pelos testes de funcionamento.

## 👩‍💻 Desenvolvimento

Projeto desenvolvido como parte da evolução do sistema Controle de Produção.