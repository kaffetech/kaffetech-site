# KaffeTech — Site institucional 2027 (rebrand)

Primeira implementação da nova identidade visual em branch de homologação. O `main` e a publicação atual não foram alterados.

## Estrutura
- `index.html`: página institucional estática e sem backend.
- `styles.css`: design system espresso/champagne e responsividade.
- `script.js`: menu acessível e ano dinâmico.
- `favicon.svg`: ícone vetorial com monograma K (provisório até validação da marca final).
- `_headers`: cabeçalhos sugeridos para Cloudflare Pages.
- `robots.txt`, `sitemap.xml`: indexação.

## Prévia local
Sirva o diretório com `python3 -m http.server 8000`, então abra http://localhost:8000.

## Deploy recomendado
Cloudflare Pages via integração Git, framework: None, build command: vazio, output directory: `/`. Configure production branch `main`; branch `feat/site-2027-rebrand` como preview. **Não altere o domínio DNS antes da homologação.** Ao migrar de GitHub Pages, revisar o CNAME e os registros DNS atuais antes do corte.

## Revisão antes de produção
1. Validar identidade visual, texto de marketing, CTAs, links e contatos.
2. Inserir prints **reais**, redigidos e aprovados do Control Pro e demais produtos. Não expor cliente, token, nome de máquina, domínio interno ou IP privado.
3. Testar mobile, acessibilidade, segurança, Lighthouse, SEO e política de privacidade aplicável.
4. Verificar DNS, domínio e HTTPS no Cloudflare Pages e definir rollback.
5. Somente após aprovação, merge por pull request em main.

**Importante:** Control Pro está em homologação. A seção usa um placeholder explícito, nunca uma captura fictícia apresentada como real. A hospedagem e os registros DNS não foram modificados por este commit.
