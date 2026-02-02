import express from 'express';
import cors from 'cors';
import products from './data.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


app.get('/api/products', (req, res) => {
    // console.log(products);
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});