import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSecurityJitnetworkaccesspolicies implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Security Jitnetworkaccesspolicies',
                name: 'N8nDevAzureSecurityJitnetworkaccesspolicies',
                icon: { light: 'file:./azure-security-jitnetworkaccesspolicies.png', dark: 'file:./azure-security-jitnetworkaccesspolicies.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Security Center API specification for Microsoft.Security resource provider.',
                defaults: { name: 'Azure Security Jitnetworkaccesspolicies' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSecurityJitnetworkaccesspoliciesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
