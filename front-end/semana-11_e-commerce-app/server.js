const express = require('express');

const app = express();

const port = 3000;


// Middleware para arquivos estáticos
app.use(express.static('public'));


// Endpoint dos produtos
app.get('/products', (req, res) => {

  const products = [
    { id: 1, name: 'Produto 1', price: 100 },
    { id: 2, name: 'Produto 2', price: 150 },
    { id: 3, name: 'Produto 3', price: 200 },
  ];

  res.json(products);

});


// Página principal
app.get('/', (req, res) => {

  res.send(`

    <html>

      <head>
        <title>E-commerce</title>
      </head>

      <body>

        <h1>Lista de Produtos</h1>

        <h2 id="cart-count">Carrinho: 0 itens</h2>

        <ul id="products-list"></ul>

        <script>

          let cart = 0;

          fetch('/products')
            .then(response => response.json())
            .then(products => {

              const list = document.getElementById('products-list');

              products.forEach(product => {

                const li = document.createElement('li');

                const button = document.createElement('button');

                button.innerText = 'Adicionar ao Carrinho';

                button.addEventListener('click', () => {

                  cart++;

                  document.getElementById('cart-count').innerText =
                    'Carrinho: ' + cart + ' itens';

                });

                li.innerHTML =
                  product.name + ' - R$ ' + product.price + ' ';

                li.appendChild(button);

                list.appendChild(li);

              });

            });

        </script>

      </body>

    </html>

  `);

});


// Iniciar servidor
app.listen(port, () => {

    console.log(`Servidor rodando em http://localhost:${port}`);
  
  });