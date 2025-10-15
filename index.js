
require('dotenv').config()
const express =require ('express')

const app = express()

const port = 4000


app.get('/',(req,res)=>{

res.send('Hello World!')

})
app.get('/twitter',(req,res)=>{
    res.send('ambujdotcom')
})

app.get('/login',(req,res)=>{
    res.send('<h1>Please login at Node Delpoyment</h1>')
})

app.get('/youtube',(req,res)=>{

    res.send('<h2>Aplication of Node js </h2>')
})
app.listen(process.env.PORT,()=>{

    console.log(`Example listening on port ${port}`);
})