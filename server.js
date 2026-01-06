const express = require("express");
const app = express();
const port = 4000;
// Exercise 1
app.get('/greetings/:username', (req, res) => {
    const username = req.params.username;
    if (username === 'Christy'){
        res.send(`Hello there, ${username}!`);
    } else if (username === 'Mathilda'){
        res.send(`What a delight to see you once more, ${username}.`);
    } else {
        res.send(`${username} does not belong here.`);
    }

});

// Exercise 2
app.get('/roll/:numDice', (req, res) => {
const numDice = Number(req.params.numDice);
if (isNaN(numDice)) {
    res.send('You must specify a number.');
}
const roll = Math.floor(Math.random() * (numDice +1));
 res.send(`You rolled a ${roll}`);
})

// Exercise 3
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

app.get('/collectibles/:idx', (req, res) => {
    const idx = Number(req.params.idx);
    if (isNaN(idx) || idx < 0 || idx >= collectibles.length) {
        res.send("This item is not yet in stock. Check back soon!");
    } 
    const item = collectibles[idx];
    res.send( `So, you want the ${item.name}? That will be $${item.price}, it can be yours!` );
})

// Exercise 4
  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
app.get('/shoes', (req, res) => {
 let results = shoes;
 const type = req.query.type;
 const maxPrice = Number(req.query.maxPrice);
 const minPrice = Number(req.query.minPrice);

 if (!isNaN(minPrice)) {
    results = results.filter(shoe => shoe.price >= minPrice);
 }
 
 if (!isNaN(maxPrice)) {
    results = results.filter(shoe => shoe.price <= maxPrice);
 }

 if (type) {
    results = results.filter(shoe => shoe.type === type);
 }

 res.send(results)
});



app.listen(4000, () => {
    console.log(`Server is running on http://localhost:${port}`);
})