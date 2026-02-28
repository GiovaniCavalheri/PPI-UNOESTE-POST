import express, { response } from 'express';

const server = express(); 
const PORT = 3000; 

server.use(express.urlencoded({ extended: true }));
app.use(express.static("/publico"));


// ==> rota inicial 

server.get("/", (req, res) => {
    const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Planejamento de Carreira Dev</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>

<body>

    <main>
        <section>
            <h1>Planejamento de Carreira Dev</h1>
            <p>Preencha as informações abaixo para gerar seu roadmap personalizado.</p>

            <form id="Form">

                <div>
                    <h2>Dados Básicos</h2>

                    <label for="nome">Nome</label>
                    <input type="text" id="nome" name="nome" required>

                    <label for="nivel">Nível Atual</label>
                    <select id="nivel" name="nivel" required>
                        <option value="">Selecione</option>
                        <option value="iniciante">Iniciante</option>
                        <option value="intermediario">Intermediário</option>
                        <option value="avancado">Avançado</option>
                    </select>
                </div>
                <div>
                    <h2>Stack Atual</h2>

                    <label><input type="checkbox" name="stack" value="html"> HTML</label>
                    <label><input type="checkbox" name="stack" value="css"> CSS</label>
                    <label><input type="checkbox" name="stack" value="javascript"> JavaScript</label>
                    <label><input type="checkbox" name="stack" value="typescript"> TypeScript</label>
                    <label><input type="checkbox" name="stack" value="react"> React</label>
                    <label><input type="checkbox" name="stack" value="node"> Node.js</label>
                    <label><input type="checkbox" name="stack" value="csharp"> C#</label>
                </div>

                <!-- Objetivo -->
                <div>
                    <h2>Objetivo Profissional</h2>

                    <label for="objetivo">Qual seu objetivo?</label>
                    <select id="objetivo" name="objetivo" required>
                        <option value="">Selecione</option>
                        <option value="frontend">Aprofundar em Frontend</option>
                        <option value="backend">Migrar para Backend</option>
                        <option value="fullstack">Virar Fullstack</option>
                        <option value="mobile">Desenvolvimento Mobile</option>
                        <option value="arquitetura">Arquitetura de Software</option>
                    </select>
                </div>

                <div>
                    <h2>Disponibilidade</h2>

                    <label for="horas">Horas de estudo por semana</label>
                    <input type="number" id="horas" name="horas" min="1" max="60" required>

                    <label for="prazo">Prazo estimado (meses)</label>
                    <input type="number" id="prazo" name="prazo" min="1" max="60">
                </div>

                <div>
                    <h2>Preferência de Mercado</h2>

                    <label><input type="radio" name="mercado" value="clt" required> CLT</label>
                    <label><input type="radio" name="mercado" value="freelancer"> Freelancer</label>
                    <label><input type="radio" name="mercado" value="exterior"> Trabalhar para Exterior</label>
                    <label><input type="radio" name="mercado" value="empreender"> Empreender</label>
                </div>

                <!-- Botão -->
                <div>
                    <button type="submit">Gerar Roadmap</button>
                </div>

            </form>
        </section>
    </main>

</body>
</html>
  `;
  response.send(html);
}); 

// ==> req POST
server.post("/submit", (req, res) => {

})















server.listen(PORT, () => {
  console.log(`Servidor express rodando na Porta: http://localhost:${PORT}/`);
});