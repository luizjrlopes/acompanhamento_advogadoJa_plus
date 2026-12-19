# Restrição de segredos na implantação

A revisão automática anterior rejeitou gravar segredos em arquivos `.env` na pasta de acompanhamento e expô-los na conversa. Esta restrição permanece vigente. Credenciais e URLs com senha devem ser configuradas diretamente nas variáveis protegidas dos serviços, sem cópia para o repositório, artefatos de publicação, logs ou chat. Se for necessário criar ou alterar uma credencial, o responsável assume o navegador para concluir essa etapa.
