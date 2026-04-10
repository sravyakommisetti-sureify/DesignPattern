// we use strategy pattern whenever we have a lot of conditional logic in our software
// suppose we want to provide a notification service, usually we have sms and email service.

// the logic looks something like this.

function sendSms(receipientUsername: string, message: string) {
  console.log(`Sent a sms to ${receipientUsername}: ${message}`);
}

function sendEmail(address: string, message: string) {
  console.log(`Sent a mail to ${address}: ${message}`);
}

function notificationService(type: "sms" | "email") {
  switch (type) {
    case "sms":
      return sendSms;
    case "email":
      return sendEmail;
  }
}

// notificationService("email")("m@gmail.com", "message");

// Apply strategy design pattern here

interface NotificationService {
  readonly sendNotification: () => void;
}

class NotificationServiceImplmentor implements NotificationService {
  notificationStrategy: NotificationService | null = null;
  setNotificationType(type: NotificationService) {
    this.notificationStrategy = type;
  }
  sendNotification() {
    return this.notificationStrategy?.sendNotification;
  }
}

class SMSNotificationService implements NotificationService {
  sendNotification() {
    return sendSms;
  }
}

class EmailNotificationService implements NotificationService {
  sendNotification() {
    return sendEmail;
  }
}

const smsSerivce = new NotificationServiceImplmentor();
smsSerivce.setNotificationType(new SMSNotificationService());
const func = smsSerivce.sendNotification();
