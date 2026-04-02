const express = require("express");
const connectDB = require("./db/config.js");
const cors = require("cors");

const Update = require("./db/updates");
const Comment = require("./db/comments");
const User = require("./db/users");
const Order = require("./db/orders");

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

const PORT = 8000

app.post("/signup", async (req, res) => {
  try {
    let user = new User(req.body);
    let result = await user.save();
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" });
  }
});

app.post("/updates", async (req, res) => {
  try {
    let update = new Update(req.body);
    let result = await update.save();
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" });
  }
});

app.post("/login", async (req, res) => {
  try {
    if (req.body.email && req.body.password) {
      let user = await User.findOne(req.body);
      if (user) res.send(user);
      else res.send({ result: "result not found" });
    } else res.send({ result: "result not found" });
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" });
  }
});
app.post("/reserve", async (req, res) => {
  try {
    let order = new Order(req.body);
    let result = await order.save();

    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" });
  }
});

app.delete("/order/:id", async (req, res) => {
  try {
    let result = await Order.deleteOne({ _id: req.params.id });
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" });
  }
});

app.delete("/news/:id", async (req, res) => {
  try {
    let result = await Update.deleteOne({ _id: req.params.id });
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" });
  }
});

/* comments */
app.post("/comment", async (req, res) => {
  try {
    let comment = new Comment(req.body);
    let result = await comment.save();
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" });
  }
});
/* get comment */
app.get("/comments", async (req, res) => {
  try {
    const comments = await Comment.find();
    if (comments.length > 0) res.send(comments);
    else res.send({ result: "result not found" });
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" })
  }
});

/* comment delete */
app.delete("/comment/:id", async (req, res) => {
  try {
    let result = await Comment.deleteOne({ _id: req.params.id });
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" })
  }
});

/* comment update */
app.get("/update/:id", async (req, res) => {
  try {
    let result = await Comment.findOne({ _id: req.params.id });
  
    if (result) res.send(result);
    else res.send({ result: "result not found" });
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" })
  }
});

/* updation */
app.put("/update/:id", async (req, res) => {
  try {
    let result = await Comment.updateOne(
      { _id: req.params.id },
      { $set: req.body },
    );
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Something went wrong" })
  }
});

app.listen(PORT  , (req , res) => {
  console.log("Server is running on port : " , PORT)
});
