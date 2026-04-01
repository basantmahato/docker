import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send('Hello from container');
});

app.listen(3000, () => {
    console.log('Server is running on container');
});