# Oráculo Iniciático

Aplicativo web responsivo dos 22 Arcanos Maiores, criado, publicado e colocado à venda por mim, com apoio de IA generativa. O código é privado por ser um produto comercial; este repositório apresenta o projeto.

**Site:** https://guiatarotiniciatico.online

**Teste grátis (mesa de tiragens, sem login):** https://diegorezz.github.io/oraculo-iniciatico/teste/

## Telas do aplicativo

<table>
<tr><td align="center" width="33%"><img src="https://guiatarotiniciatico.online/assets/app-oraculo.webp" alt="Escolha da consulta" width="240"><br><sub>Escolha da consulta</sub></td><td align="center" width="33%"><img src="https://guiatarotiniciatico.online/assets/app-mesa.webp" alt="Mesa de cartas" width="240"><br><sub>Mesa de cartas</sub></td><td align="center" width="33%"><img src="https://guiatarotiniciatico.online/assets/app-arcano-dia.webp" alt="Arcano do Dia" width="240"><br><sub>Arcano do Dia</sub></td></tr>
<tr><td align="center" width="33%"><img src="https://guiatarotiniciatico.online/assets/app-grimorio.webp" alt="Grimório e Alma" width="240"><br><sub>Grimório e Alma</sub></td><td align="center" width="33%"><img src="https://guiatarotiniciatico.online/assets/app-diario.webp" alt="Diário de Estudo" width="240"><br><sub>Diário de Estudo</sub></td></tr>
</table>

## Funcionalidades
- Mesa de tiragens e Arcano do Dia
- Diário e modo de estudo com repetição espaçada
- Contas de usuário com sincronização na nuvem
- Certificado de conclusão
- PWA (instalável)

## Tecnologias
HTML, CSS e JavaScript sem frameworks, Supabase, GitHub e Netlify.

## Problemas que resolvi
| Problema | Causa | Solução |
|---|---|---|
| Avatares não carregavam | Pasta não publicada no servidor | Nova publicação com todos os arquivos |
| Aba de estudos sem a carta | Recursão infinita com a fila vazia | Controle explícito de sessão iniciada |
