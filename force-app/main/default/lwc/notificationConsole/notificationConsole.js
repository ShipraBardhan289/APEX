import { subscribe, unsubscribe, onError } from "lightning/empApi";
import { LightningElement, track } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
export default class NotificationConsole extends LightningElement {
    @track
    notifications = [];
    async connectedCallback() {

        // Configure default error handler for the EMP API
        onError((error) => {
            this.dispatchEvent(
                new ShowToastEvent({
                    variant: "error",
                    title: "EMP API Error",
                    message: "Check your browser's developer console for more details."
                })
            );
            console.log("EMP API error reported by server: ", JSON.stringify(error));
        });
        // Subscribe to our notification platform event with the EMP API
        // listen to all new events
        // and handle them with handleNotificationEvent
        this.subscription = await subscribe(
            "/event/Notification__e",
            -1,
            (event) => this.handleNotificationEvent(event)
        );
        // Display a toast to inform the user that we're ready to receive notifications
        this.dispatchEvent(
            new ShowToastEvent({
                variant: "success",
                title: "Ready to receive notifications"
            })
        );
        // this.dispatchEvent(
        //     new ShowToastEvent({
        //         variant: "success",
        //         title: "Ready to receive notifications"
        //     })
        // );
        // this.notifications = [
        //     { id: "id1", time: "00:01", message: "Greetings Trailblazer!" },
        //     { id: "id2", time: "00:02", message: "Congratulations on building this first version of the app." },
        //     { id: "id3", time: "00:03", message: "Beware of the bears." }
        // ];
    }
    disconnectedCallback() {
        // Unsubscribe from EMP API
        unsubscribe(this.subscription);
    }
    handleClearClick() {
        this.notifications = [];
    }
    get notificationCount() {
        return this.notifications.length;
    }
    handleNotificationEvent(event) {
        console.dir(event);
        // Parse event data
        const id = event.data.event.replayId;
        const message = event.data.payload.Message__c;
        const utcDate = new Date(event.data.payload.CreatedDate);
        const time = `${utcDate.getMinutes()}:${utcDate.getSeconds()}`;
        // Add notification to view
        const notification = {
            id,
            message,
            time
        };
        this.notifications.push(notification);
        // Show notification message as a toast
        this.dispatchEvent(
            new ShowToastEvent({
                variant: "info",
                title: message
            })
        );
    }

    // on click of board button on external system on heroku app - event object gets intialized
    //     {
    //     "data": {
    //         "schema": "2-WbrEYaxZwZWJVS5I0l9Q",
    //         "payload": {
    //             "CreatedById": "005dM00000L6mNdQAJ",
    //             "Message__c": "Watch out, bear spotted!",
    //             "CreatedDate": "2025-07-28T14:44:13.427Z"
    //         },
    //         "event": {
    //             "EventUuid": "3e145a44-17b2-459f-8e8f-a34e2ef51717",
    //             "replayId": 40563571,
    //             "EventApiName": "Notification__e"
    //         }
    //     },
    //     "channel": "/event/Notification__e"
    // }
}