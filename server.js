const express = require('express');
const user = require('./data/users')
const app = express();
const session=require("express-session")

app.use(express.static('public'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.set("view engine", "ejs")



app.use(session({
  secret:"QWHGVBGHV",
  resave:false,
  saveUninitialized:true,
  cookie:{
    secure : false
  }
}))
app.use((req,res,next)=>{
  res.set('Cache-Control',"no-store")
  next();
})


const useremail = "test@gmail.com";
const userpassword = "1234"

app.get('/', (req, res) => {
 
  if(req.session.user){
    res.redirect("/home")
  }
  else{
    res.render("login",{ error1: null })
  }
})

app.post('/login', (req, res) => {
  const { email, password } = req.body

  const validuser=user.find(n=>n.password==password && n.username==email)
  if (validuser) {
    req.session.user=email
    res.redirect("/home")
  }
  else {
    res.render("login", { error1: "Invalid Email id and Password" })
  }
})
app.get('/home', (req, res) => {
 
  if(req.session.user){
    res.render("home")
  }
  else{
    res.redirect("/")
  }
})

app.get("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.log(err);
      res.status(404).send("Could not log out");
    } else {
      res.redirect("/");
    }
  });
});


app.listen(4444, () => {
  console.log(`app is running http://localhost:4444/`)
})