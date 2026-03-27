const jsonServer = require('json-server')
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middileware = jsonServer.defaults()


const PORT = 3000

server.use(middileware)    

server.use(router)

server.listen(PORT,()=>{
    console.log(`server started running at PORT:${PORT}....waiting for the client request..`);
    
})