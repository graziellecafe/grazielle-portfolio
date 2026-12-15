/* 
/public/barbies/1-secretaria.png
/public/barbies/2-ymca-tirolesa.png
/public/barbies/3-fotovoltaico.png
/public/barbies/4-monitora-eletrica.png
/public/barbies/5-diretora-da.png
/public/barbies/6-dev-software.png

Se quiser que eu gere agora os recortes individuais de cada uma das 8 Barbies (para você salvar direto na pasta public/barbies/), me avise qual delas quer começar!



Salve src/index.css e src/components/BarbieZoomModal.tsx.

Rode pnpm dev e abra a URL no navegador.


Para gerar as imagens de cada etapa nesse estilo exato (sem os brilhos/halos ao redor): quando o limite de geração de imagens estiver disponível, podemos gerar cada etapa usando essa mesma referência visual da YMCA (WhatsApp Image 2026-12-13 at 20.09.15.jpeg) e do estilo do portfólio (12-foto-final.png), pedindo explicitamente:   
Mesma paleta pastel de fundo rosado/cinza com linhas sutis de circuito nos cantos;

Caminho de grama verde com pedras cinzas contornando ao redor da cena (não colado como caixa retangular);

Barbie em destaque com zoom suave na cena, sem halo/brilho rosa ao redor;

Cards no estilo Sakura pastel com numeração 01, 02... e ícone ilustrado central.

Para ajustar o código no seu projeto (src/components/GardenPath.tsx e src/components/BarbieZoomModal.tsx): podemos transformar o BarbieZoomModal.tsx em um zoom direto na cena da etapa (sem fundo escuro tapando o jardim inteiro e sem moldura pesada ao redor da boneca), com os cards no estilo pastel com numeração 01, 02 e ícone central, todos girando juntos no mesmo tempo (duration-700) e mantendo o movimento de namastê na etapa da Índia.


Onde você edita o texto de cada profissão
Você edita todos os títulos, anos e descrições em src/data/profissoes.ts, dentro do array PROFISSOES_BARBIE:

TypeScript
{
  id: 6,
  nome: "Diretora — Assistência Estudantil", // <- edite o título aqui
  ano: "2022",                               // <- edite o ano aqui
  ...




  │   │   ├── 1-secretaria-zoom.jpg              ← manter (já existe)
│   │   ├── 2-ymca-savannah-zoom.jpg           ← manter (já existe)
│   │   ├── 3-piracanga-bahia-zoom.jpg         ← adicionar depois (zoom automático provisório já funciona)
│   │   ├── 4-estagio-eletrica-zoom.jpg        ← adicionar depois
│   │   ├── 5-monitora-ufop-zoom.jpg           ← adicionar depois
│   │   ├── 6-fundacao-estudar-zoom.jpg        ← adicionar depois
│   │   ├── 7-diretorio-academico-zoom.jpg     ← adicionar depois
│   │   ├── 8-iniciacao-cientifica-zoom.jpg    ← adicionar depois
│   │   ├── 9-dev-fullstack-zoom.jpg           ← adicionar depois
│   │   ├── 10-twu-india-zoom.jpg              ← adicionar depois
│   │   └── 11-ai-engineer-zoom.jpg            ← adicionar depois
│   └── cards/
│       ├── card-verso.png                     ← manter (verso da carta Sakura)
│       └── card-frente.png
}
*/
