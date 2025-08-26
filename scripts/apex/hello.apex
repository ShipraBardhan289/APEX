// Use .apex files to store anonymous Apex.
// You can execute anonymous Apex in VS Code by selecting the
//     apex text and running the command:
//     SFDX: Execute Anonymous Apex with Currently Selected Text
// You can also execute the entire file by running the command:
//     SFDX: Execute Anonymous Apex with Editor Contents

string tempvar = 'Enter_your_name_here';
System.debug('Hello World!');
System.debug('My name is ' + tempvar);

System.enqueueJob(new WarehouseCalloutService());

List<Mission_Allocation__e> missionAllocationEvents = new List<Mission_Allocation__e>();

Mission_Allocation__e newMissionAllocationEvent = new Mission_Allocation__e(
    Mission_Number__c = 'T-0000001', 
    Contact_Id__c = '003dM00000tAAEkQAO' 
);

missionAllocationEvents.add(newMissionAllocationEvent);

List<Database.SaveResult> results = EventBus.publish(missionAllocationEvents);

Database.executeBatch(new PilotRatingBatch());