const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const multer = require('multer');

const app = express();
app.use(cors());
// Aumentar el límite para aceptar imágenes en base64 (hasta 5MB)
app.use(bodyParser.json({ limit: '15mb' }));
app.use(bodyParser.urlencoded({ limit: '15mb', extended: true }));



const DATA_FILE = path.join(__dirname, 'data.json');

async function readData() {
  try {
    const exists = await fs.pathExists(DATA_FILE);
    if (!exists) {
      const initial = { users: [], recipes: [] };
      await fs.writeJson(DATA_FILE, initial, { spaces: 2 });
      return initial;
    }
    return await fs.readJson(DATA_FILE);
  } catch (err) {
    console.error('Error reading data file', err);
    return { users: [], recipes: [] };
  }
}

async function writeData(data) {
  await fs.writeJson(DATA_FILE, data, { spaces: 2 });
}

app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email y password son requeridos' });

  const data = await readData();
  const exists = data.users.find(u => u.email === email);
  if (exists) return res.status(409).json({ error: 'Usuario ya existe' });

  const user = { id: Date.now(), email, password };
  data.users.push(user);
  await writeData(data);
  res.json({ ok: true, user: { id: user.id, email: user.email } });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email y password son requeridos' });

  const data = await readData();
  const user = data.users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });

  // simple response — en un sistema real devolverías token
  res.json({ ok: true, user: { id: user.id, email: user.email } });
});

app.get('/api/recipes', async (req, res) => {
  const data = await readData();
  res.json({ ok: true, recipes: data.recipes });
});

// Healthcheck simple
app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'recetas-backend', time: new Date().toISOString() });
});


app.post('/api/recipes', async (req, res) => {
  try {
    let { title, ingredients, steps, author, comments } = req.body || {};
    if (!title) return res.status(400).json({ error: 'Título requerido' });

    if (typeof ingredients === 'string') {
      try { ingredients = JSON.parse(ingredients); } catch { ingredients = []; }
    }
    if (typeof steps === 'string') {
      try { steps = JSON.parse(steps); } catch { steps = []; }
    }

    const data = await readData();
    const recipe = {
      id: Date.now(),
      title,
      ingredients: Array.isArray(ingredients) ? ingredients : [],
      steps: Array.isArray(steps) ? steps : [],
      author: author || null,
      comments: comments || ''
    };
    data.recipes.push(recipe);
    await writeData(data);
    res.json({ ok: true, recipe });
  } catch (err) {
    console.error('POST /api/recipes error:', err);
    res.status(500).json({ error: err.message || 'Error interno al guardar la receta' });
  }
});

// Editar receta (PUT) — permite reemplazar imagen
app.put('/api/recipes/:id', async (req, res) => {
  const { id } = req.params;
  let { title, ingredients, steps, author, comments } = req.body || {};
  if (!id) return res.status(400).json({ error: 'ID requerido' });
  const data = await readData();
  const idx = data.recipes.findIndex(r => String(r.id) === String(id));
  if (idx === -1) return res.status(404).json({ error: 'Receta no encontrada' });
  if (typeof ingredients === 'string') {
    try { ingredients = JSON.parse(ingredients); } catch { ingredients = data.recipes[idx].ingredients; }
  }
  if (typeof steps === 'string') {
    try { steps = JSON.parse(steps); } catch { steps = data.recipes[idx].steps; }
  }
  data.recipes[idx] = {
    ...data.recipes[idx],
    title: title ?? data.recipes[idx].title,
    ingredients: ingredients ?? data.recipes[idx].ingredients,
    steps: steps ?? data.recipes[idx].steps,
    author: author ?? data.recipes[idx].author,
    comments: comments ?? data.recipes[idx].comments
  };
  await writeData(data);
  res.json({ ok: true, recipe: data.recipes[idx] });
});

app.delete('/api/recipes', async (req, res) => {
  const { id } = req.body || {};
  if (!id) return res.status(400).json({ error: 'ID requerido' });
  const data = await readData();
  const initial = data.recipes.length;
  data.recipes = data.recipes.filter(r => r.id !== id);
  if (data.recipes.length === initial) return res.status(404).json({ error: 'Receta no encontrada' });
  await writeData(data);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
