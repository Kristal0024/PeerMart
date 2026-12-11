import { createContext, useContext, useState } from "react";

const NotificationContext = createContext();
export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState([]);
  const [hasNewNotification, setHasNewNotification] = useState(false);

  const showNotification = (message) => {
    const newNotification = {
      id: Date.now(),
      message: message,
      read: false,
    };
    setNotification((prev) => [...prev, newNotification]);
    setHasNewNotification(true);
  };
  const markAsRead = () => {
    setNotification((prev) => {
const unreadNotifications=prev.filter((item)=>!item.read)

unreadNotifications.forEach((item)=>{
setTimeout(()=>{
setNotification((current)=>
current.filter((notification)=>

notification.id!==item.id)
)
},20000)
})

      const updated = prev.map((item) => ({
        ...item,
        read: true,
      }));
      return updated;
    });
    setHasNewNotification(false);
  };
  return (
    <NotificationContext.Provider
      value={{
        notification,
        setNotification,
        showNotification,
        markAsRead,
        hasNewNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  return useContext(NotificationContext);
};
