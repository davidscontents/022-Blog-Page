import express from "express";
import ejs from "ejs";

const app = express();
const port = 3000;
let posts = [];

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));

// GET all posts (Homepage)
app.get("/", (req, res) => {
    res.render("index.ejs", {pageTitle: "Blog Page", posts: posts});
});

// GET single post view
app.get('/posts/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (post) {
        res.render('post', { post: post });
    } else {
        res.status(404).send('Post not found');
    }
});

// GET new post form
app.get('/new', (req, res) => {
    res.render('edit', { post: null }); // Use the edit template for creating new posts
});

// POST new post
app.post('/new', (req, res) => {
    const now = new Date().toLocaleString();
    const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    const newPost = {
        id: newId,
        title: req.body.title,
        content: req.body.content,
        date: now,
        update: ""
    };
    posts.push(newPost);
    res.redirect('/');
});

// GET edit post form
app.get('/edit/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (post) {
        res.render('edit', { post: post });
    } else {
        res.status(404).send('Post not found');
    }
});

app.post('/edit/:id', (req, res) => {
    const now = new Date().toLocaleString();
    const postIndex = posts.findIndex(p => p.id == req.params.id);
    if (postIndex !== -1) {
        posts[postIndex].title = req.body.title;
        posts[postIndex].content = req.body.content;
        posts[postIndex].date = now;
        posts[postIndex].update = "updated";
        res.redirect(`/posts/${req.params.id}`);
    } else {
        res.status(404).send('Post not found');
    }
});

// POST delete post (using a POST route for simplicity without extra methods)
app.post('/delete/:id', (req, res) => {
    posts = posts.filter(p => p.id != req.params.id);
    res.redirect('/');
});

app.get("/about", (req, res) => {
    res.render("about.ejs", {pageTitle: "About Us"});
});

app.get("/contact", (req, res) => {
    res.render("contact.ejs", {pageTitle: "Contact Us"});
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});