const path = require("path");
// GET /products
const getProducts = (req, res) => {
  res.sendFile(path.join(__dirname, "../view/index.html"));
};

// GET /products/:id
const getProductById = (req, res) => {
  const id = req.params.id;
  res.send(`Fetching product with ID: ${id}`);
};

// POST /productsA
const addProduct = (req, res) => {
 // res.send("Adding a new product");
    console.log(req.body);
    res.json({value: req.body.productName});
};

module.exports = {
  getProducts,
  getProductById,
  addProduct
};
