// Mock In-Memory Database for Testing
// This allows the app to work without MongoDB installed

const mockDb = {
  users: [],
  properties: [],
  tenants: [],
  documents: [],
  maintenanceRequests: []
};

let idCounter = {
  users: 1,
  properties: 1,
  tenants: 1,
  documents: 1,
  maintenanceRequests: 1
};

function generateId(type) {
  return `${type}_${idCounter[type]++}`;
}

module.exports = {
  // User operations
  async createUser(userData) {
    const user = {
      _id: generateId('users'),
      ...userData,
      createdAt: new Date()
    };
    mockDb.users.push(user);
    return user;
  },

  async findUserByEmail(email) {
    return mockDb.users.find(u => u.email === email);
  },

  async findUserById(id) {
    return mockDb.users.find(u => u._id === id);
  },

  // Property operations
  async createProperty(propertyData) {
    const property = {
      _id: generateId('properties'),
      ...propertyData,
      tenants: [],
      documents: [],
      maintenanceRequests: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    mockDb.properties.push(property);
    return property;
  },

  async findPropertiesByOwner(ownerId) {
    return mockDb.properties.filter(p => p.owner === ownerId);
  },

  async findPropertyById(id) {
    return mockDb.properties.find(p => p._id === id);
  },

  async updateProperty(id, updates) {
    const property = mockDb.properties.find(p => p._id === id);
    if (property) {
      Object.assign(property, updates, { updatedAt: new Date() });
    }
    return property;
  },

  async deleteProperty(id) {
    const index = mockDb.properties.findIndex(p => p._id === id);
    if (index !== -1) {
      mockDb.properties.splice(index, 1);
      return true;
    }
    return false;
  },

  // Tenant operations
  async createTenant(tenantData) {
    const tenant = {
      _id: generateId('tenants'),
      ...tenantData,
      documents: [],
      maintenanceRequests: [],
      createdAt: new Date()
    };
    mockDb.tenants.push(tenant);
    
    // Add to property
    const property = mockDb.properties.find(p => p._id === tenantData.property);
    if (property && !property.tenants.includes(tenant._id)) {
      property.tenants.push(tenant._id);
    }
    
    return tenant;
  },

  async findTenantsByProperty(propertyId) {
    return mockDb.tenants.filter(t => t.property === propertyId);
  },

  async findTenantById(id) {
    return mockDb.tenants.find(t => t._id === id);
  },

  async updateTenant(id, updates) {
    const tenant = mockDb.tenants.find(t => t._id === id);
    if (tenant) {
      Object.assign(tenant, updates);
    }
    return tenant;
  },

  async deleteTenant(id) {
    const tenant = mockDb.tenants.find(t => t._id === id);
    if (tenant && tenant.property) {
      const property = mockDb.properties.find(p => p._id === tenant.property);
      if (property) {
        property.tenants = property.tenants.filter(tid => tid !== id);
      }
    }
    
    const index = mockDb.tenants.findIndex(t => t._id === id);
    if (index !== -1) {
      mockDb.tenants.splice(index, 1);
      return true;
    }
    return false;
  },

  // Document operations
  async createDocument(docData) {
    const doc = {
      _id: generateId('documents'),
      ...docData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    mockDb.documents.push(doc);
    
    // Add to property
    if (docData.property) {
      const property = mockDb.properties.find(p => p._id === docData.property);
      if (property && !property.documents.includes(doc._id)) {
        property.documents.push(doc._id);
      }
    }
    
    return doc;
  },

  async findDocumentsByProperty(propertyId) {
    return mockDb.documents.filter(d => d.property === propertyId);
  },

  async findDocumentById(id) {
    return mockDb.documents.find(d => d._id === id);
  },

  async updateDocument(id, updates) {
    const doc = mockDb.documents.find(d => d._id === id);
    if (doc) {
      Object.assign(doc, updates, { updatedAt: new Date() });
    }
    return doc;
  },

  async deleteDocument(id) {
    const index = mockDb.documents.findIndex(d => d._id === id);
    if (index !== -1) {
      mockDb.documents.splice(index, 1);
      return true;
    }
    return false;
  },

  // Maintenance Request operations
  async createMaintenanceRequest(reqData) {
    const req = {
      _id: generateId('maintenanceRequests'),
      ...reqData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    mockDb.maintenanceRequests.push(req);
    
    // Add to property
    if (reqData.property) {
      const property = mockDb.properties.find(p => p._id === reqData.property);
      if (property && !property.maintenanceRequests.includes(req._id)) {
        property.maintenanceRequests.push(req._id);
      }
    }
    
    return req;
  },

  async findMaintenanceByProperty(propertyId) {
    return mockDb.maintenanceRequests.filter(r => r.property === propertyId);
  },

  async findMaintenanceById(id) {
    return mockDb.maintenanceRequests.find(r => r._id === id);
  },

  async updateMaintenance(id, updates) {
    const req = mockDb.maintenanceRequests.find(r => r._id === id);
    if (req) {
      Object.assign(req, updates, { updatedAt: new Date() });
    }
    return req;
  },

  // Utility
  async connect() {
    console.log('✅ Mock Database Connected (In-Memory)');
    return true;
  },

  async disconnect() {
    console.log('Mock Database Disconnected');
    return true;
  },

  // Get all data (for debugging)
  getAllData() {
    return mockDb;
  },

  // Clear all data
  clearAll() {
    mockDb.users = [];
    mockDb.properties = [];
    mockDb.tenants = [];
    mockDb.documents = [];
    mockDb.maintenanceRequests = [];
    idCounter = {
      users: 1,
      properties: 1,
      tenants: 1,
      documents: 1,
      maintenanceRequests: 1
    };
  }
};
