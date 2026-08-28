import RobotProfileImage from '../assets/robot.png'
import UserProfileImmage from '../assets/user.png'

export function ChatMessage({message, sender}){
        return (
          <div className={sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
            {sender === 'robot' && <img  src={RobotProfileImage} className="chat-message-profile"/>}
            <div className="chat-message-text">{message}</div> 
            {sender === 'user' && <img  src={UserProfileImmage} className="chat-message-profile"/>}
          </div>
        );
      }