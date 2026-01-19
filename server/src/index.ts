// code for basic chat b/w the users used clintes like client 1, postman, postwomwn(hoppscotch)

// import { WebSocketServer, WebSocket} from 'ws';

// const wss = new WebSocketServer({ port: 8080 });
// const allSockets: WebSocket[] = [];

// console.log("WebSocket server running on port 8080");

// wss.on('connection', (socket) => {
//   socket.send("Welcome to the WebSocket server!");
//   allSockets.push(socket);
//   socket.on('message', (message: Buffer) =>{
//     console.log('received on server %s', message);
//     const msg = message.toString();
//     for(let i = 0; i < allSockets.length; i++ ){
//         const client = allSockets[i];
//         // @ts-ignore
//         if(client.readyState === WebSocket.OPEN){
//             // @ts-ignore
//             client.send(msg);
//         }
//    }

//    socket.on('close', () => {
//     const index = allSockets.indexOf(socket);
//     if (index !== -1) {
//       allSockets.splice(index, 1);
//     }
//     });
// }); 
// });

// example scema of request 

// {
//     "type": "chat" OR "room"
//     "payload" :{
//         "roomId" : 123
//     }
// }


// code for a chat rooms 
import { WebSocketServer, WebSocket} from 'ws';

interface user{
    socket: WebSocket,
    roomId : string
}

const wss = new WebSocketServer({ port: 8080 });
const allSockets: user[] = [];

console.log("WebSocket server running on port 8080");

wss.on('connection', (socket) => {
  socket.send("Welcome to the WebSocket server!");
    // converting parsed megasage to json object
    socket.on('message', (message) =>{
        const parsedMsg = JSON.parse(message as unknown as string);
        if(parsedMsg.type === "room"){
            allSockets.push({
                socket,
                roomId : parsedMsg.payload.roomId
            })
        }

        if(parsedMsg.type === "chat"){
            const currentRoom = allSockets.find((x) => x.socket == socket)?.roomId;

            allSockets.forEach((x) => {
                if(x.roomId == currentRoom){
                    x.socket.send(parsedMsg.payload.msg);
                }
            });
        }
    }); 
});
