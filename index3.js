const {createReadStream,createWriteStream,writeFileSync,readFileSync}=require("node:fs")
const {resolve} = require("node:path")
const { createGzip, gzip } = require("node:zlib")
const absoluteRead = resolve("./dataread.txt")
const absoluteWrite = resolve("./datawrite.txt")
const absoluteWriteZip = resolve("./datawrite.zip")
//==============================================question 1================================================//
const readstream = createReadStream(absoluteRead,{encoding:"utf-8",highWaterMark:156})
const writestream = createWriteStream(absoluteWrite)
const writestreamGzip = createWriteStream(absoluteWriteZip)
const Gzip=createGzip()
readstream.on("data",(chunk)=>{
    // console.log(chunk)
})
//===============================================question 2===============================================//
// readstream.on("data",(chunk)=>{
//     writestream.write(chunk)
// })
//===============================================question 3===============================================//
// readstream.pipe(Gzip).pipe(writestreamGzip)
const http  = require("node:http")
const port = 3001
const server = http.createServer((req,res)=>{
//===============================================Part 2 question 1===============================================//
    if(req.method==="POST"&&req.url==="/users"){
        let data = '';
        req.on("data",(chunk)=>{
            data+=chunk;
        })
        req.on("end",()=>{
            const newUser = JSON.parse(data)
            const filepath = resolve("users2.json")
            const users = JSON.parse(readFileSync(filepath,"utf-8"))
            const userExist = users.find((user)=>{
                return user.email===newUser.email
            })
            if(userExist){
                res.writeHead(200,{"content-type":"application/json"})
                res.write(JSON.stringify({message:"Email already exist"}))
                return res.end() 
            }
            users.push(newUser)
            writeFileSync(filepath,JSON.stringify(users,null,2))
            res.writeHead(200,{"content-type":"application/json"})
            res.write(JSON.stringify({message:"New User has been added Successfuly"}))
            return res.end()
        })
    }
//===============================================Part 2 question 2===============================================//
    else if(req.method==="PATCH"&&req.url==="/users/id"){
        let data=''
        req.on("data",(chunk)=>{
            data+=chunk
        })
        req.on("end",()=>{
            const {name,email,age,id} = JSON.parse(data)
            const filepath = resolve("users2.json")
            const users = JSON.parse(readFileSync(filepath,"utf-8"))            
            const userExist = users.find((user)=>{
                return user.id===id
            })
        if(!userExist){
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "User ID Not found" }));
        }
        if(userExist){
            userExist.name=name
            userExist.email=email
            userExist.age=age
            writeFileSync(filepath,JSON.stringify(users,null,2))
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "User updated successfully" }));    
            // return res.end()
        }            
        })
    }
//===============================================Part 2 question 3===============================================//
    else if (req.method==="DELETE"&&req.url==="/user/id"){
        let data = ''
        req.on("data",(chunk)=>{
            data+=chunk
        })
        req.on("end",()=>{  const {id} = JSON.parse(data)
        const filepath = resolve("users2.json")
        const users = JSON.parse(readFileSync(filepath,"utf-8"))            
        const userIndex = users.findIndex((user)=>{
            return user.id===id
        })
        if(userIndex==-1){
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ message: "User ID Not found" }));    
        }
        users.splice(userIndex, 1)
        writeFileSync(filepath,JSON.stringify(users,null,2))
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "User deleted successfully"}));    
    })
    }
//===============================================Part 2 question 4===============================================//
    else if(req.method==="GET"&&req.url==="/users"){
        const users=readFileSync(resolve("./users2.json"))
        res.writeHead(200,{"content-type":"application/json"})
        res.write(users)
        return res.end()
    }
//===============================================Part 2 question 5===============================================//
    else if(req.method==="GET"&&req.url.startsWith("/user/")){
        const id = Number(req.url.split("/")[2]);
        const filepath = resolve("users2.json");
        const users = JSON.parse(readFileSync(filepath, "utf-8"));
        const user = users.find(USER=>USER.id===id)
    if(!user){
            return res.end("User ID not found")
        }
        res.writeHead(200,{"content-type":"application/json"})
        return res.end(JSON.stringify(user))    
    }
    else{
        res.writeHead(404,{"content-type":"text/plane"})
        res.write(JSON.stringify({message:"404 page Not found"}))
        return res.end()        
    }
})
server.listen(port,()=>{
    console.log("running on port",port);
})
//=====================================================Part 3 question1========================================================//
//Event loop is the heart if nodejs that check continueosly the event queue if it's not empty it proccess the requests





//=====================================================Part 3 question2========================================================//
//libuv is a low level library written in c/c++ that handle asynchronous i/o operations like filesystem access




//=====================================================Part 3 question3========================================================//
//the single thread in js assign the operation to the libuv that have 4 virtual worker threads and decide to use these threads
//or the operating system threads




//=====================================================Part 3 question4========================================================//
//call stack is a LIFO stack that executes JavaScript code.
//A queue is a FIFO that takes requests from clients via JS handler and holds callbacks from completed async operations.
//A loop that constantly checks 3 things : 
//1-Expired Timers(macrotasks):callbacks associated with setTimeout() for example
//2-Pending I/O Callbacks
//3-Microtasks and Other Immediate Callbacks :queues (for process.nextTick() and Promise.then() for example





//=====================================================Part 3 question5========================================================//
//the thread pool are the threads of the libuv that execute the async operations and the size can be set by 
//using UV_THREADPOOL_SIZE environment variable




//=====================================================Part 3 question6========================================================//
//blocking : js uses it's single thread to handle blocking operation 
//non-blocking : js uses libuv to handle non-block operations and contionue executing blocking operations using the same single thread 