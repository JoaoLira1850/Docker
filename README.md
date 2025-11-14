
# node_docker_app

Aplicação web simples em Node.js que:
- Sobe um servidor HTTP na porta **3000**.
- Gera/atualiza um arquivo **`data.json`** contendo o campo `timedate` com a **data e hora local** do sistema no formato ISO 8601 com **offset de fuso** (ex.: `2025-11-05T10:43:00-03:00`).  
- Endpoint **`/data`** devolve o JSON atual e atualiza o arquivo.

## Estrutura
```
node_docker_app/
├─ server.js
├─ package.json
├─ Dockerfile
├─ .dockerignore
└─ README.md
```

## Como rodar localmente (sem Docker)

> Requer Node.js 18+ (recomendado 20).

```bash
# entrar na pasta do projeto
cd node_docker_app

# instalar (não há dependências, mas mantemos o fluxo)
npm install

# start
npm start
```

Acesse: <http://localhost:3000>  
JSON: <http://localhost:3000/data>

O arquivo `data.json` será criado/atualizado na raiz do projeto.

## Como construir a imagem Docker

```bash
# dentro da pasta node_docker_app
docker build -t node-docker-app:1.0 .
```

## Como executar o contêiner

```bash
docker run --rm -p 3000:3000 --name node-docker-app node-docker-app:1.0
```

- Abra <http://localhost:3000> no navegador.
- Veja o JSON e gere o `data.json` atualizado em <http://localhost:3000/data>.

## Testes rápidos

### Verificar o HTML
```bash
curl http://localhost:3000/
```

### Verificar o JSON (atualiza o arquivo `data.json`)
```bash
curl http://localhost:3000/data
```

### Ver o arquivo dentro do contêiner
Em outro terminal:
```bash
docker exec -it node-docker-app sh -lc "cat /app/data.json"
```

## Observações de boas práticas de contêinerização
- Usamos `node:20-alpine` (imagem base enxuta).
- Porta exposta via `EXPOSE 3000` e bind com `-p 3000:3000`.
- `.dockerignore` para evitar copiar artefatos desnecessários.
- Aplicação *stateless*; o arquivo é gravado no sistema de arquivos do contêiner. Caso queira persistir fora do contêiner, monte um volume:  
  ```bash
  docker run --rm -p 3000:3000 -v "$PWD":/app node-docker-app:1.0
  ```

## Exemplo de `data.json`
```json
{
  "timedate": "2025-11-05T10:43:00-03:00"
}
```

## Publicação no Git (exemplo GitHub)

```bash
# dentro da pasta node_docker_app
git init
git add .
git commit -m "feat: Node app + Dockerfile gerando data.json com data/hora local"
gh repo create seu-usuario/node_docker_app --public --source=. --remote=origin --push
# ou configure manualmente: git remote add origin https://github.com/seu-usuario/node_docker_app.git && git push -u origin main
```


