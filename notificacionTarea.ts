namespace BridgePatternJP {

    // Implementación
    interface NotificationChannel {
        send(message: string): void;
    }

    // Implementación concretas
    class EmailChannel implements NotificationChannel {
        send(message: string): void {
            console.log(`Enviando notificación por correo electronico: ${message}`);
        }
    }

    class SMSChannel implements NotificationChannel {
        send(message: string): void {
            console.log(`Enviando notificación por SMS: ${message}`);
        }
    }

    class PushNotificationChannel implements NotificationChannel {
        send(message: string): void {
            console.log(`Enviando notificación push: ${message}`);
        }
    }

    class WhatsAppChannel implements NotificationChannel {
        send(message: string): void {
            console.log(`Enviando notificación por WhatsApp: ${message}`);
        }
    }

    // Abstracción
    abstract class Notification {
        protected channel: NotificationChannel;

        constructor(channel: NotificationChannel) {
            this.channel = channel;
        }

        setChannel(channel: NotificationChannel): void {
            this.channel = channel;
        }

        abstract notify(message: string): void;
    }

    class AlertNotification extends Notification {
        override notify(message: string): void {
            console.log("---> Notificación - Alerta");
            this.channel.send(message);
        }
    }

    class ReminderNotification extends Notification {
        override notify(message: string): void {
            console.log("----> Notificación - Recordatorio")
            this.channel.send(message);
        }
    }

    function main() {

        const llamadaMaldita = new AlertNotification(new SMSChannel());
        llamadaMaldita.notify("\nALERTA: John Pork te está llamando. Contestale rápido");



        llamadaMaldita.setChannel(new PushNotificationChannel());
        llamadaMaldita.notify("\nALERTA: John Pork te está llamando. Contestale rápido");


        const avistamientoPork = new AlertNotification(new WhatsAppChannel());
        avistamientoPork.notify("\nJohn Pork esta al acecho");

        const recordatorioLlamada = new AlertNotification(new WhatsAppChannel());
        recordatorioLlamada.notify("\nRECORDATORIO: Tienes que llamarle a John Pork a las 3:33 AM para que no te venga a visitar");
    }

    main();
}