
function Chatreply({message,sender}){

    //const message=props.message;
    //const {message,sender}=props;

 /*   if(sender==='user'){
        return(
            <div style={{display:"flex",alignItems:"center", gap:"10x"}} >
                <p>{message}</p>
                <img src="/internet-user-icon-laptop-vector-260nw-424928293.webp"width="50" alt="user" />
            </div>
        );
    }*/

    return(
        <div style ={{display:"flex", alignItems:"center", gap:"10x"}}>
           
           
           { sender==='bot' && <img src="/chatbot.png " width="50" alt="bot" />}
            <p>{message}</p>
            { sender==='user' && <img src="/internet-user-icon-laptop-vector-260nw-424928293.webp"width="50" alt="user" />}
        </div>
    );
}



function ChatBot(){

    return (
        <div>
            <input placeholder="hello type anything you want"></input>
            <button>send</button>
        </div>
    );
}



function CompleteChat()

{

    return (
   <div>
    <ChatBot />
    <Chatreply message="hi" sender="bot"/>
    <Chatreply message="hello I need to know your name" sender="user"/>
    <Chatreply message="My name is Chatbot" sender="bot"/>
    <Chatreply message="Do I get Successful in my Life" sender="user"/>

    <Chatreply message="yes you will get 1 crore package and everrbody will respect you" sender="bot"/>



    </div>

    );

}

export default CompleteChat;