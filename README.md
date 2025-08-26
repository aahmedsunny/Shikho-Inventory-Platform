# Inventory Management Platform

A comprehensive React-based digital inventory management system for Shikho educational products.

## 📥 Getting Started

### **Option 1: Clone from GitHub**
```bash
git clone <your-repo-url>
cd shikho-inventory-platform
npm install
npm start
```

### **Option 2: Download and Install**

## 🚀 Quick Start (3 Steps)

### **Step 1: Install Node.js**
- Go to [nodejs.org](https://nodejs.org)
- Download and install the "LTS" version

### **Step 2: Run These Commands**
```bash
# Install dependencies
npm install

# Start the application
npm start
```

### **Step 3: Open Your Browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## ✨ What You'll See

- **Beautiful Dashboard** with KPIs and metrics
- **7 Interactive Views** accessible via top navigation
- **Professional Design** with modern Tailwind CSS styling
- **Responsive Interface** that works on all devices

## 🎯 Features

- **Dashboard**: Overview with KPIs and summary information
- **Inventory Assignment**: Create and manage new inventory batches
- **Inventory Allocation**: Hierarchical distribution network management
- **Allocation Screen**: Simplified allocation interface with tree view
- **Sales Tracking**: Advanced agent performance monitoring and product status tracking
- **Simple Sales**: Basic sales tracking interface
- **Settlement Workflow**: Automated voucher generation and financial reporting

## 📁 Project Structure

```
src/
├── components/
│   ├── InventoryDashboard.js        # Main dashboard with KPIs
│   ├── InventoryAssignment.js       # Inventory batch creation
│   ├── InventoryAllocation.js       # Advanced allocation with tree view
│   ├── AllocationScreen.js          # Simple allocation interface
│   ├── SalesTrackingAgents.js       # Advanced sales monitoring
│   ├── SimpleSalesTracking.js       # Basic sales tracking
│   └── SettlementWorkflow.js        # Financial settlement & reporting
├── App.js                           # Main application with navigation
└── index.js                         # React entry point
```

## 🛠️ Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🧭 Navigation

The platform includes seven main views accessible via the top navigation:

1. **Dashboard** - Overview with KPIs and summary tables
2. **Inventory Assignment** - Create new inventory batches and generate codes
3. **Inventory Allocation** - Advanced hierarchical distribution management
4. **Allocation Screen** - Simplified allocation with tree view
5. **Sales Tracking** - Advanced agent performance and product monitoring
6. **Simple Sales** - Basic sales status tracking
7. **Settlement** - Handle financial settlements and voucher generation

## 🎨 Technology Stack

- React 18
- Modern JavaScript (ES6+)
- Tailwind CSS for styling
- Create React App for build tooling

## 💼 Business Model

- Multi-level distribution network (Shikho → Exim → Retailers → Agents)
- 65% revenue share to Shikho, 35% to distribution network
- Digital educational products (HSC/SSC materials, engineering bundles)

## 🔧 Troubleshooting

### **"npm not found" Error:**
- Install Node.js from [nodejs.org](https://nodejs.org)

### **"Port 3000 already in use" Error:**
- Close other applications or use: `npm start -- --port 3001`

### **Styling not working:**
- Make sure you ran `npm install` first
- Check that `src/index.css` exists with Tailwind imports

## 📋 Component Mapping

| Component | Description |
|-----------|-------------|
| `SettlementWorkflow.js` | Financial settlement system |
| `SalesTrackingAgents.js` | Advanced sales tracking |
| `SimpleSalesTracking.js` | Basic sales interface |
| `InventoryAllocation.js` | Hierarchical allocation |
| `AllocationScreen.js` | Simple allocation view |
| `InventoryAssignment.js` | Inventory creation |
| `InventoryDashboard.js` | Main dashboard |

## 🎉 Perfect For

- **Business presentations** and client demos
- **Stakeholder meetings** and team collaboration
- **Portfolio showcase** and development learning
- **Inventory management** system demonstration
