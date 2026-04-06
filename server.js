// import express from 'express' usando o import para alternativa type: "module"

const express = require('express');
const app = express()

app.use(express.json()); 
// app.use(express.urlencoded({ extended: true })); 

const usuarios = [
    {id: 1, nome: "Joaquim", email: "joaquim@gamil.com"},
    {id: 2, nome: "Eliseu", email: "eliseu@gamil.com"},
    {id: 3, nome: "Menianga" , email: "menianga@gamil.com"}
];

// GET: LISTAGEM 
app.get('/', (req, res) => {
  res.send('API criado com Node.js com sucesso!')
});
// GET:LISTAR TODOS OS DADOS 

app.get("/usuarios", (req, res) => {
    res.status(200).json(usuarios)
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
});

// POST: CRIAR USUARIO
app.post("/usuarios", (req, res) => {
    const {nome, email} = req.body;

    if(!nome){
        return res.status(400).json({erro: "Nome é obrigatório"});
    }

    const id  = usuarios.length + 1;
    const usuario = {id, nome, email}
    usuarios.push(usuario);

    res.status(201).json(usuarios);
});

//PUT: ATUALIZAR UM USUARIO PELO ID

// app.put("/usuario/:id", (res, req) => {
//     const id = Number(req.params.id);
//     const { nome, email} = req.body;

//     if(!nome){
//         return res.status(400).json({erro: "Nome obrigatorio"});
//     }

//     const usuario = usuarios.find(u => u.id === id);

//     if(!usuario){
//         return res.status(404).json({erro: "Usuario não encontrado"});
//      }

//   usuario.nome = nome;

//   res.status(200).json(usuario);
// });

// PUT: atualizar um usuário pelo id
app.put('/usuarios/:id', (req, res) => {
  const { id } = req.params;
  const { nome, email } = req.body;
  const index = usuarios.findIndex(u => u.id == id);
  if (index === -1) return res.status(404).json({ erro: 'Não encontrado' });
  usuarios[index] = { ...usuarios[index], nome, email };
  res.json(usuarios[index]);  // Retorna o atualizado
});

// DELETE: remover um usuário pelo id

app.delete('/usuarios/:id', (req, res) => {
  console.log('DELETE recebido!');  // Debug
  const { id } = req.params;

  const index = usuarios.findIndex(u => u.id == id);
  if (index === -1) return res.status(404).json({ erro: 'Usuário não encontrado' });

  usuarios.splice(index, 1);  // Remove do array
  res.json({ mensagem: 'Usuário deletado com sucesso' });
});




