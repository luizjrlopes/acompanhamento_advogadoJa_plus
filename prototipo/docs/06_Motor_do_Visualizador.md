# AdvogadoJá Plus — Motor do visualizador

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Responsabilidade

`motores/motor_visualizador.js`, `estilos/visualizador.css` e `index.html` formam a interface documental. O visualizador usa o motor de telas como dependência, não recria seus componentes. `loadModel()` lê o modelo embutido (`lab-data`) ou os arquivos modulares por HTTP, monta o contrato e resolve os assets. O CSS da tela é carregado no iframe, separado do CSS externo.

## 2. Interface

A tela selecionada ocupa o espaço principal. A barra inferior reúne Telas, Jornada, Formato, Estados, Inspeção e navegação Anterior/Próxima. Painéis e modais são temporários; não ocupam permanentemente as laterais. Catálogo agrupa páginas por domínio e oferece busca por nome/ID. Roteiro é opcional; sem roteiro, a navegação percorre a ordem do catálogo, não presume fluxo de negócio.

Formato controla largura real, altura e modo de escala; o seletor de estado exibe somente opções relacionadas à tela corrente. Mudança de formato não deve trocar o estado nem modificar os JSONs. O ajuste visual é independente da largura lógica. Escala 100% deve permitir conferir a dimensão real, com rolagem externa quando necessário.

## 3. Inspeção e simulação

- **Inspecionar**: ação de um elemento abre documentação do evento, validações, serviço quando definido, estados e destinos. A expansão das seções continua disponível.
- **Navegar**: executa transições locais e cenários simulados, com escolha explícita quando há ramificações. Nenhum serviço de produção é chamado.
- Estado de percurso, formulário fictício, contexto e seleção de formato pertencem à sessão do visualizador. O conteúdo documental não modifica a fonte.
- O menu externo é independente de `menu_drawer` do aplicativo; o primeiro seleciona páginas para estudo, o segundo pertence ao contrato visual.

## 4. Mudanças permitidas na camada externa

Organizar catálogo, filtros, posição de controles, modal, busca e experiência de navegação. Não alterar elementos internos do aplicativo para acomodar a casca externa. Usar referências e callbacks do motor, com DOM do iframe como região isolada. Conferir fechamento de modal, retorno de foco e funcionamento dos controles em diferentes dimensões. Regenerar o HTML após mudar a interface.
