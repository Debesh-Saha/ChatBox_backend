import { WebSocketServer, WebSocket } from "ws";
const wss= new WebSocketServer({port: 8080});

interface User{
    socket: WebSocket,
    room:string
}

let allSockets: User[] =[];

wss.on("connection", (socket)=>{
    socket.on("message", (message)=>{
        const parsedMessage= JSON.parse(message as unknown as string);
        
        if(parsedMessage.type==="join"){
            console.log("User connected to room: "+ parsedMessage.payload.roomId);
            allSockets.push({
                socket,
                room: parsedMessage.payload.roomId
            })
        }
        if (parsedMessage.type==="chat"){
            console.log("user want to chat");
            const user = allSockets.find(u => u.socket === socket);
            if (!user) return;
            const currentUserRoom = user.room;

            allSockets.filter((u) => u.room === currentUserRoom)
            .forEach((u) => u.socket.send(parsedMessage.payload.message));
        }
    })  
    socket.on("close", ()=>{
        allSockets= allSockets.filter(x=> x.socket!= socket);
    })
})
