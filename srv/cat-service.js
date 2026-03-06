const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

module.exports = cds.service.impl(function () {

    this.on('READ', 'BPA', async (req) => {

        // 1. GET Call

        // const response = await executeHttpRequest(
        //     { destinationName: 'BPA_from_CAPM' },
        //     {
        //         method: 'GET',
        //         url: '/workflow/rest/v1/workflow-instances',

        //     }
        // )
        // return response.data;


        // 2. POST Call

        // const response = await executeHttpRequest(
        //     { destinationName: 'BPA_from_CAPM' },
        //     {
        //         method: 'POST',
        //         url: '/workflow/rest/v1/workflow-instances',
        //         data: {
        //             "definitionId": "us10.36129a10trial.bpaemployeecreation.pR_Employee_Creation",
        //             "context": {
        //                 "employeeId": "8000",
        //                 "employeeName": "abhay",
        //                 "contact": 99,
        //                 "email": "abhay@gmail.com",
        //                 "address": "bhopal"
        //             }
        //         }
        //     }
        // )
        //  return response.data;


        // 3. GET Call by ID

        // const id = "6966bc3b-16dd-11f1-b272-eeee0a834c94";
        // const response = await executeHttpRequest(
        //     { destinationName: 'BPA_from_CAPM' },
        //     {
        //         method: 'GET',
        //         url: `/workflow/rest/v1/workflow-instances/${id}`,

        //     }
        // )
        // return response.data;

        ///////////////// Instance Wrokflow ////////////////////
        //////////////// BPA Employee Creation ////////////////

        // Variable for Employee Id
        const employeeId = "1100";

        // Triggering the BPA
        const wfInstance = await executeHttpRequest(
            { destinationName: 'BPA_from_CAPM' },
            {
                method: 'POST',
                url: '/workflow/rest/v1/workflow-instances',
                data: {
                    "definitionId": "us10.36129a10trial.bpaemployeecreation.pR_Employee_Creation",
                    "context": {
                        "employeeId": employeeId,
                        "employeeName": "Muskan",
                        "contact": 55,
                        "email": "muskan@gmail.com",
                        "address": "indore"
                    }
                }
            }
        )

        // Assigning the workflow instance Id
        const wfId = wfInstance.data.id;

        // Fetching the task id using workflow instance id (Perticular Task)
        const Task = await executeHttpRequest(
            { destinationName: 'BPA_from_CAPM' },
            {
                method: 'GET',
                url: `/workflow/rest/v1/task-instances?workflowInstanceId=${wfId}`,

            }
        )

        // Assigning Task id and it fetches latest task
        const taskId = Task.data[0].id;

        //Update the task using its Id
        const response = await executeHttpRequest(
            { destinationName: 'BPA_from_CAPM' },
            {
                method: 'PATCH',
                url: `/workflow/rest/v1/task-instances/${taskId}`,
                data: {
                    status: 'COMPLETED',
                    decision: 'approve'
                }

            }
        )

        // Add New Entity to Employee.

        // Triggering the wait for Post Api Call
        const PostApiCall = await executeHttpRequest(
            {
                destinationName: 'BPA_from_CAPM'
            },
            {
                method: 'POST',
                url: '/unified/v1/triggers/api/us10.36129a10trial.bpaemployeecreation.waitForPostApi',
                headers: {
                    'irpa-api-key': 'lBs2JrpZVdQOEQz5QA_pcw-u-YPJlbFw',
                    'Content-Type': 'application/json'
                },
                data: {
                    executionId: wfId,
                    inputs: {}
                }
            }
        )

        // Get entity from Employee by key

        //  Triggering the wait for Get Api Call
        const GetApiCall = await executeHttpRequest(
            {
                destinationName: 'BPA_from_CAPM'
            },
            {
                method: 'POST',
                url: '/unified/v1/triggers/api/us10.36129a10trial.bpaemployeecreation.waitForGetApi',
                headers: {
                    'irpa-api-key': 'lBs2JrpZVdQOEQz5QA_pcw-u-YPJlbFw',
                    'Content-Type': 'application/json'
                },
                data: {
                    executionId: wfId,
                    inputs: {}
                }
            }
        )

        // Update Employee Entity

        //  const UpdateEmployee = await executeHttpRequest(
        //     { destinationName: 'BPA_from_CAPM' },
        //     {
        //         method: 'PATCH',
        //         url: `/workflow/rest/v1/workflow-instances/${employeeId}`,
        //         data: {
        //             "definitionId": "us10.36129a10trial.bpaemployeecreation.pR_Employee_Creation",
        //             "context": {
                       
        //                 "employeeName": "Muskan Solanki",
        //                 "contact": 12,
        //                 "email": "abc@gmail.com",
        //                 "address": "Pune"
        //             }
        //         }
        //     }
        // )


        // Triggering the wait for Patch Api Call
        const PatchApiCall = await executeHttpRequest(
            {
                destinationName: 'BPA_from_CAPM'
            },
            {
                method: 'POST',
                url: '/unified/v1/triggers/api/us10.36129a10trial.bpaemployeecreation.waitForPatchApi',
                headers: {
                    'irpa-api-key': 'lBs2JrpZVdQOEQz5QA_pcw-u-YPJlbFw',
                    'Content-Type': 'application/json'
                },
                data: {
                    executionId: wfId,
                    inputs: {}
                }
            }
        )

        // Excel_Extraction automation
        // Instance Completed.

        console.log ("Instance Completed Successfully");

    })

})