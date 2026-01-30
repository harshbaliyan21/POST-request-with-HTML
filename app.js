const express = require('express');
const app = express();
app.use(express.json());

app.use(express.static('public'));

app.use('/api/product', require('./routes/routesproject'));

app.get('/', (req, res) => {
	res.send('Hello World!');
});
app.use((req, res, next) => {
	res.status(404).send('Sorry, we could not find that!');
});

app.listen(3000, () => {
	console.log('Server is running on http://localhost:3000');
});

