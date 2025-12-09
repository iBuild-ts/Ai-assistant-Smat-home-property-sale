const { OpenAI } = require('langchain/llms/openai');
const { initializeAgentExecutorWithOptions } = require('langchain/agents');
const { Tool } = require('langchain/tools');
const MaintenanceRequest = require('../models/MaintenanceRequest');
const Property = require('../models/Property');
const Tenant = require('../models/Tenant');

// Define tools for the agent
const tools = [
  new Tool({
    name: 'create_maintenance_request',
    description: 'Create a new maintenance request for a property',
    async func(input) {
      try {
        const { propertyId, tenantId, title, description, priority, category } = JSON.parse(input);
        const request = new MaintenanceRequest({
          property: propertyId,
          tenant: tenantId,
          title,
          description,
          priority,
          category
        });
        await request.save();
        return `Maintenance request created: ${request._id}`;
      } catch (error) {
        return `Error: ${error.message}`;
      }
    }
  }),
  
  new Tool({
    name: 'get_property_info',
    description: 'Get information about a property',
    async func(propertyId) {
      try {
        const property = await Property.findById(propertyId).populate('tenants');
        return JSON.stringify(property);
      } catch (error) {
        return `Error: ${error.message}`;
      }
    }
  }),
  
  new Tool({
    name: 'get_maintenance_status',
    description: 'Get status of maintenance requests for a property',
    async func(propertyId) {
      try {
        const requests = await MaintenanceRequest.find({ property: propertyId });
        return JSON.stringify(requests);
      } catch (error) {
        return `Error: ${error.message}`;
      }
    }
  }),
  
  new Tool({
    name: 'update_maintenance_status',
    description: 'Update the status of a maintenance request',
    async func(input) {
      try {
        const { requestId, status } = JSON.parse(input);
        const request = await MaintenanceRequest.findByIdAndUpdate(
          requestId,
          { status, updatedAt: Date.now() },
          { new: true }
        );
        return `Maintenance request updated: ${JSON.stringify(request)}`;
      } catch (error) {
        return `Error: ${error.message}`;
      }
    }
  })
];

class PropertyManagementAgent {
  constructor() {
    this.llm = new OpenAI({
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: 'gpt-4o',
      temperature: 0.7
    });
  }

  async executeTask(task, propertyId) {
    try {
      const executor = await initializeAgentExecutorWithOptions(tools, this.llm, {
        agentType: 'openai-functions',
        verbose: true
      });

      const result = await executor.call({
        input: `${task}\nProperty ID: ${propertyId}`
      });

      return result.output;
    } catch (error) {
      console.error('Agent error:', error);
      throw error;
    }
  }
}

module.exports = new PropertyManagementAgent();
