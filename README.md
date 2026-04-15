# VFit

VFit é a base do app e landing page da Veras Personal para captação, gestão de alunas e experiência por plano.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Supabase (preparado)

## Rotas principais

- `/` — landing page
- `/login` — login
- `/register` — cadastro
- `/admin` — painel admin
- `/admin/leads` — leads
- `/admin/students` — alunas
- `/admin/plans` — planos
- `/app` — dashboard da aluna

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse:

- http://localhost:3000

## Variáveis de ambiente

Crie um arquivo `.env.local` com:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
```

Sem essas chaves, o projeto funciona visualmente, mas recursos reais de persistência/autenticação ficam em modo preparado.

## Deploy na Vercel

1. Suba este projeto para um repositório GitHub.
2. Importe o repositório na Vercel.
3. Framework detectado: **Next.js**.
4. Configure as variáveis de ambiente, se já estiver usando Supabase.
5. Faça o deploy.

## Status atual

- Landing page pronta
- Área da aluna estruturada
- Admin estruturado
- Fluxo lead → aluna preparado
- Supabase preparado
- Auth base preparada

## Próximos passos

- conectar Supabase real
- ativar autenticação real
- persistir leads e alunas
- permissões reais por plano
- pagamentos
