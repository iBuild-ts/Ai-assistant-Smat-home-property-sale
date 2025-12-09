/**
 * PropertyHub - Property Management AI Knowledge Base
 * 
 * Developer: Horla Defi
 * Copyright © 2024 Horla Defi. All Rights Reserved.
 * 
 * Comprehensive training data for property-related conversations
 * Includes 100+ property management terms and concepts
 */

const propertyKnowledgeBase = {
  // Property Types
  propertyTypes: {
    apartment: "A residential unit in a multi-unit building. Typically includes shared amenities like parking, gym, or pool.",
    house: "A single-family residential property. Offers more privacy and typically includes a yard.",
    commercial: "A property used for business purposes like offices, retail stores, or restaurants.",
    condo: "A residential unit where you own the interior space but share common areas.",
    townhouse: "A multi-story residential property, often in a row with shared walls.",
    land: "Undeveloped or raw land for future construction or investment.",
    duplex: "A building with two separate residential units.",
    villa: "A large, luxurious residential property, often with extensive grounds.",
    studio: "A small apartment with one main room combining living and sleeping areas."
  },

  // Lease Terms & Agreements
  leaseTerms: {
    "lease agreement": "A legal contract between landlord and tenant outlining rental terms, duration, and responsibilities.",
    "security deposit": "Money held by landlord as protection against property damage or unpaid rent. Typically 1-2 months rent.",
    "first month rent": "The initial rental payment due when signing the lease.",
    "last month rent": "Final rental payment, often collected upfront with security deposit.",
    "lease term": "The duration of the rental agreement. Common terms: 6 months, 1 year, 2 years.",
    "month-to-month": "A flexible lease that renews monthly without long-term commitment.",
    "lease renewal": "Extension of an existing lease agreement for another term.",
    "lease termination": "Early ending of a lease agreement, often with penalties.",
    "notice period": "Time required to notify landlord before moving out. Usually 30-60 days.",
    "rent increase": "Raise in monthly rent, typically allowed once per year with proper notice."
  },

  // Tenant Management
  tenantManagement: {
    "tenant screening": "Process of evaluating potential tenants including credit check, background check, income verification, and references.",
    "credit check": "Review of tenant's credit history to assess financial responsibility.",
    "background check": "Criminal and eviction history verification.",
    "income verification": "Proof that tenant earns at least 3x the monthly rent.",
    "reference check": "Contact with previous landlords to verify tenant reliability.",
    "tenant rights": "Legal protections for renters including right to habitable space, privacy, and non-discrimination.",
    "landlord responsibilities": "Legal obligations including maintenance, repairs, and providing safe living conditions.",
    "eviction": "Legal process to remove a tenant for non-payment or lease violation.",
    "late payment": "Rent paid after the due date. Usually incurs late fees.",
    "tenant dispute": "Disagreement between landlord and tenant regarding lease terms or property condition."
  },

  // Maintenance & Repairs
  maintenance: {
    "preventive maintenance": "Regular upkeep to prevent major repairs. Includes inspections, cleaning, and minor fixes.",
    "emergency repair": "Urgent repairs needed immediately for safety or habitability. Examples: broken heating, water leak.",
    "maintenance schedule": "Regular maintenance tasks: monthly, quarterly, semi-annual, annual.",
    "property inspection": "Thorough examination of property condition. Done at move-in, move-out, and regularly.",
    "wear and tear": "Normal deterioration from regular use. Landlord responsible for repairs.",
    "tenant damage": "Damage beyond normal wear and tear. Tenant may be charged.",
    "maintenance request": "Formal request from tenant for repairs or maintenance.",
    "maintenance cost": "Typical costs: 1-2% of property value annually.",
    "contractor": "Professional hired to perform repairs or maintenance.",
    "warranty": "Guarantee on repairs or replacements for specified period."
  },

  // Pricing & Financial
  pricing: {
    "market rent": "Average rental price for similar properties in the area.",
    "rental yield": "Annual income from rent divided by property value. Typical: 4-8%.",
    "cap rate": "Annual net income divided by property value. Used for investment analysis.",
    "property valuation": "Estimated market value of the property.",
    "appraisal": "Professional assessment of property value.",
    "mortgage": "Loan to purchase property, typically 15-30 year terms.",
    "down payment": "Initial payment when purchasing property. Typically 10-20%.",
    "closing costs": "Fees for finalizing property purchase. Typically 2-5% of price.",
    "property tax": "Annual tax based on property value, varies by location.",
    "insurance": "Protection against property damage, liability, and loss."
  },

  // Property Features & Amenities
  amenities: {
    "parking": "Dedicated or shared parking spaces. Can be covered, uncovered, or valet.",
    "gym": "Fitness facility with equipment for residents.",
    "pool": "Swimming pool for recreation and exercise.",
    "laundry": "On-site or in-unit laundry facilities.",
    "air conditioning": "Climate control system for cooling.",
    "heating": "System for warming the property during cold months.",
    "kitchen": "Cooking area with appliances. Modern kitchens increase property value.",
    "bathroom": "Sanitation facilities. Multiple bathrooms increase property appeal.",
    "balcony": "Outdoor space attached to unit.",
    "patio": "Ground-level outdoor space.",
    "garden": "Landscaped outdoor area.",
    "security": "Gated entry, security cameras, security personnel.",
    "elevator": "Vertical transportation in multi-story buildings.",
    "storage": "Additional space for belongings.",
    "furnished": "Property includes furniture and appliances."
  },

  // Dispute Resolution
  disputeResolution: {
    "security deposit dispute": "Disagreement about deductions from security deposit. Landlord must itemize deductions.",
    "repair dispute": "Disagreement about who pays for repairs. Depends on cause and lease terms.",
    "noise complaint": "Tenant complaint about excessive noise from neighbors or landlord.",
    "habitability issue": "Property doesn't meet minimum living standards. Landlord must fix.",
    "discrimination": "Unfair treatment based on protected characteristics. Illegal.",
    "harassment": "Unwanted behavior creating hostile living environment.",
    "lease violation": "Breach of lease terms by either party.",
    "mediation": "Third-party helps resolve disputes between landlord and tenant.",
    "arbitration": "Binding decision by neutral third party.",
    "small claims court": "Legal process for disputes under certain amount.",
    "tenant union": "Organization representing tenant rights and interests."
  },

  // Property Search & Listing
  propertySearch: {
    "property listing": "Advertisement of property for sale or rent with details and photos.",
    "MLS": "Multiple Listing Service - database of properties for sale.",
    "virtual tour": "Online 3D walkthrough of property.",
    "open house": "Event where property is open for public viewing.",
    "showing": "Private viewing of property by potential buyer or renter.",
    "property description": "Detailed information about property features and location.",
    "property photos": "High-quality images of property interior and exterior.",
    "property video": "Video tour of property showing all features.",
    "comparable properties": "Similar properties in area used for pricing comparison.",
    "neighborhood": "Area surrounding property including schools, shops, transportation."
  },

  // Investment & Ownership
  investment: {
    "investment property": "Property purchased to generate income through rent or appreciation.",
    "cash flow": "Monthly income from rent minus expenses.",
    "appreciation": "Increase in property value over time.",
    "depreciation": "Decrease in property value over time.",
    "equity": "Ownership stake in property. Value minus mortgage.",
    "leverage": "Using borrowed money to increase investment returns.",
    "diversification": "Spreading investments across multiple properties.",
    "real estate market": "Supply and demand for properties in an area.",
    "market trends": "Direction of property prices and rental rates.",
    "investment strategy": "Plan for acquiring and managing investment properties."
  },

  // Buying & Selling
  buyingSelling: {
    "offer": "Proposed price and terms for purchasing property.",
    "counteroffer": "Response to offer with different terms.",
    "inspection": "Professional examination of property condition before purchase.",
    "appraisal": "Lender's assessment of property value.",
    "title search": "Verification that seller has legal right to sell property.",
    "title insurance": "Protection against title defects or claims.",
    "deed": "Legal document transferring property ownership.",
    "escrow": "Neutral third party holding funds during transaction.",
    "closing": "Final step where ownership transfers and funds exchange.",
    "realtor": "Licensed professional helping buy or sell property."
  },

  // Common Issues & Solutions
  commonIssues: {
    "water leak": "Water damage from pipes, roof, or plumbing. Requires immediate repair.",
    "mold": "Fungal growth from moisture. Health hazard requiring professional removal.",
    "pest infestation": "Unwanted insects or rodents. Requires professional extermination.",
    "broken appliance": "Non-functional kitchen or laundry appliance.",
    "electrical problem": "Issues with power, outlets, or wiring. Safety hazard.",
    "plumbing issue": "Problems with water supply, drainage, or fixtures.",
    "heating problem": "Non-functional heating system. Urgent in cold weather.",
    "cooling problem": "Non-functional air conditioning. Urgent in hot weather.",
    "structural damage": "Damage to foundation, walls, or roof.",
    "paint damage": "Peeling, cracking, or fading paint."
  },

  // Legal & Compliance
  legal: {
    "fair housing": "Laws preventing discrimination in housing based on protected characteristics.",
    "security deposit law": "Regulations on how landlords handle security deposits.",
    "eviction law": "Legal process and requirements for removing tenants.",
    "lease law": "Regulations governing rental agreements.",
    "building code": "Standards for construction and safety.",
    "zoning": "Regulations on how property can be used.",
    "HOA": "Homeowners Association governing community rules and fees.",
    "property rights": "Legal ownership and use rights of property.",
    "liability": "Legal responsibility for injuries or damage on property.",
    "insurance requirement": "Mandatory insurance for property protection."
  },

  // Auction & Special Sales
  auction: {
    "property auction": "Public sale where property goes to highest bidder.",
    "auction reserve": "Minimum price seller will accept at auction.",
    "auction bid": "Offer to purchase at auction.",
    "auction increment": "Minimum increase between bids.",
    "auction timeline": "Schedule for auction process.",
    "auction terms": "Conditions and rules for auction.",
    "foreclosure auction": "Sale of property due to mortgage default.",
    "tax auction": "Sale of property for unpaid taxes.",
    "online auction": "Auction conducted through internet platform.",
    "auction house": "Organization conducting the auction."
  },

  // Lease Types
  leaseTypes: {
    "residential lease": "Rental agreement for residential property.",
    "commercial lease": "Rental agreement for business property.",
    "triple net lease": "Tenant pays rent plus property taxes, insurance, and maintenance.",
    "gross lease": "Rent includes most expenses.",
    "percentage lease": "Rent based on percentage of business revenue.",
    "lease option": "Right to purchase property at predetermined price.",
    "lease to own": "Rental agreement with option to purchase.",
    "furnished lease": "Rental includes furniture and appliances.",
    "unfurnished lease": "Rental without furniture.",
    "short-term lease": "Rental for less than one year."
  },

  // Frequently Asked Questions
  faq: {
    "how much should i charge for rent": "Research comparable properties in your area. Typically 1-2% of property value monthly.",
    "what should be in a lease": "Property details, rent amount, lease term, maintenance responsibilities, house rules, security deposit terms.",
    "how do i screen tenants": "Check credit, background, income (3x rent), employment, references from previous landlords.",
    "what is normal wear and tear": "Faded paint, worn carpet, minor marks. Landlord pays for these.",
    "can i evict a tenant": "Only for lease violation or non-payment, following legal process with proper notice.",
    "what are tenant rights": "Right to habitable space, privacy, safety, non-discrimination, repair requests.",
    "how often should i maintain property": "Monthly inspections, quarterly deep cleaning, annual professional inspections.",
    "what is a security deposit": "Money held by landlord for damages beyond normal wear. Must be returned within 30-45 days.",
    "can i raise rent": "Usually once per year with 30-60 day notice, following local laws.",
    "what is a lease violation": "Breaking lease terms like unauthorized occupants, pets, noise, or non-payment."
  }
};

/**
 * Get relevant knowledge for a query
 */
function getPropertyKnowledge(query) {
  const lowerQuery = query.toLowerCase();
  const results = [];

  // Search through all categories
  for (const category in propertyKnowledgeBase) {
    const items = propertyKnowledgeBase[category];
    
    if (typeof items === 'object') {
      for (const key in items) {
        if (key.includes(lowerQuery) || items[key].toLowerCase().includes(lowerQuery)) {
          results.push({
            category,
            key,
            value: items[key]
          });
        }
      }
    }
  }

  return results;
}

/**
 * Generate AI response based on knowledge base
 */
function generatePropertyResponse(userMessage) {
  const knowledge = getPropertyKnowledge(userMessage);
  
  if (knowledge.length === 0) {
    return generateGenericResponse(userMessage);
  }

  // Build response from knowledge base
  let response = "Based on property management knowledge:\n\n";
  
  knowledge.slice(0, 3).forEach(item => {
    response += `**${item.key.toUpperCase()}**: ${item.value}\n\n`;
  });

  response += "Is there anything specific you'd like to know more about?";
  return response;
}

/**
 * Generate generic property-related response
 */
function generateGenericResponse(userMessage) {
  const responses = {
    greeting: "Hello! I'm your Property Management AI Assistant. I can help with questions about leases, tenants, maintenance, pricing, and more. What would you like to know?",
    help: "I can assist with:\n- Lease agreements and terms\n- Tenant screening and management\n- Property maintenance and repairs\n- Pricing and financial matters\n- Dispute resolution\n- Property features and amenities\n- Investment strategies\n- Buying and selling\n- Legal and compliance issues\n\nWhat topic interests you?",
    default: "I'm here to help with property management questions. Could you be more specific about what you need help with? For example: leases, tenants, maintenance, pricing, or disputes?"
  };

  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return responses.greeting;
  } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
    return responses.help;
  }
  
  return responses.default;
}

module.exports = {
  propertyKnowledgeBase,
  getPropertyKnowledge,
  generatePropertyResponse,
  generateGenericResponse
};
