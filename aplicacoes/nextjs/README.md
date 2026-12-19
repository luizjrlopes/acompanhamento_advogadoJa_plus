# Next.js — AdvogadoJá Plus V1

Frontend e Backend são aplicações independentes. NEXT_PUBLIC_API_MODE=backend é o padrão; NEXT_PUBLIC_BACKEND_API_URL define a API. O modo mock exige NEXT_PUBLIC_MOCK_API_URL e ambiente de desenvolvimento/homologação. Não há proxy nem fallback silencioso.

Layouts Frontend compõem guarda, onboarding e casca uma vez por área. Cada main.tsx usa MainContainer com variante explícita. Backend mantém /v1 com rotas públicas antes da autenticação e persistência MongoDB. Google/Apple simulados são validados pelo Backend. Sem testes, builds, servidores ou homologação nesta tarefa.
