# Solut_e Energia — Site institucional

Site institucional da Solut_e Energia. HTML, CSS e JavaScript puros (sem build, sem dependências) — basta abrir os arquivos num navegador ou servir a pasta com qualquer servidor estático.

## Estrutura

```
/
├── index.html              → Início
├── sobre.html               → Quem somos
├── mercado-livre.html       → Mercado Livre de Energia
├── smart.html                → Solut_e Smart
├── radar.html                 → Radar (notícias + reajustes tarifários)
├── contato.html              → Contato / formulário
├── cases.html                 → Cases e resultados
├── solucoes.html             → Soluções (página órfã, sem link de entrada)
├── lp-analise-gratis.html   → Landing page para anúncios
└── assets/                    → Todas as imagens, vídeos e fontes do site
```

## Rodando localmente

Como não há build nem dependências, qualquer servidor estático funciona:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Ou simplesmente abra `index.html` diretamente no navegador (alguns recursos, como os vídeos, podem exigir um servidor local em vez de abrir o arquivo direto).

## Pendências conhecidas

- **Formulário de contato:** hoje só valida os campos e mostra uma mensagem de sucesso — não envia para lugar nenhum ainda. Combinamos de integrar com uma planilha do Google (via Google Apps Script) depois.
- **Dados pendentes de confirmação:** alguns textos nas páginas Cases, Smart e Mercado Livre têm trechos marcados como "[a confirmar]" aguardando informações da Solut_e.
- **Mapa de reajustes tarifários (Radar):** os dados de 19 distribuidoras já estão carregados, mas alguns pontos da planilha original ainda aguardam confirmação (ver anotações dentro da própria interface, no card de cada distribuidora).

## Sobre as fontes e vídeos

Todos os assets usados no site (imagens, vídeos, as fontes Neurial Grotesk) estão em `/assets`, referenciados por caminho relativo em cada página. Nenhuma dependência externa além das fontes do Google Fonts (IBM Plex Mono / Space Grotesk / IBM Plex Sans), carregadas via CDN do Google.
