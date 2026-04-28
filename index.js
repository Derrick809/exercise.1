const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({'data': '123'});
  console.log(req);
});

app.post('/source', (req, res) => {
  res.json({'data': 'This is my source page'});
}); 



//makin post request
app.post('/data', (req, res) => {
    const data = req.body;
  res.json({'message': 'Data submitted successfully'});
});

app.listen(8000, () => {
    console.log("server started");
});