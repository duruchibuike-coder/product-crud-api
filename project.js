//Import Express
const express = require('express'); 

//Create an instance of Express
const app = express();

// Set the port number
const PORT = 3003;

//middleware to parse JSON request bodies
app.use(express.json());

//create our products array
let products = [
    {      id: 1,
        name: "Rice",
        price: 80000,
        quantity: 10,
        size: "50kg",
        category: "Food",
        brand: "Mama Gold",
        color: "White",
        description: "Premium rice",
        manufacturer: "Olam"
    },
    {
        id: 2,
        name: "Groundnut Oil",
        price: 15000,
        quantity: 20,
        size: "5 litres",
        category: "Cooking Oil",
        brand: "Golden Penny",
        color: "Golden",
        description: "Refined groundnut oil",
        manufacturer: "Flour Mills"
    },
    {
        id: 3,
        name: "Sugar",
        price: 5000,
        quantity: 30,
        size: "2kg",
        category: "Food",
        brand: "Dangote",
        color: "White",
        description: "Granulated sugar",
        manufacturer: "Dangote Group"
    },
    {
        id: 4,
        name: "Spaghetti",
        price: 1500,
        quantity: 50,
        size: "500g",
        category: "Food",
        brand: "Golden Penny",
        color: "Yellow",
        description: "Long-cut pasta",
        manufacturer: "Flour Mills"
    },
    {
        id: 5,
        name: "Milk",
        price: 8000,
        quantity: 25,
        size: "400g",
        category: "Dairy",
        brand: "Peak",
        color: "White",
        description: "Full cream milk powder",
        manufacturer: "FrieslandCampina"
    }
];

//Get all products
app.get('/', (req, res) => {
    res.json(products);
});

//Get a single product by ID
app.get('/:id', (req, res) => {
    const productId = Number(req.params.id);
    const product = products.find((item) => item.id === productId);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
});

//post a new product
app.post('/', (req, res) => {
    const newProduct = req.body;

products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// PUT - Update an existing product
app.put("/:id", (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(
        (item) => item.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const updatedProduct = {
        ...req.body,
        id: productId
    };

    products[productIndex] = updatedProduct;

    res.json({
        message: "Product updated successfully",
        product: updatedProduct
    });
});

// DELETE - Remove a product
app.delete("/:id", (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(
        (item) => item.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});


//Start our server and listen on the specified port
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


