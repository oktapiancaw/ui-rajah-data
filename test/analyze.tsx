import React, { useState, useCallback, useMemo } from 'react';
import ReactFlow, { 
  MiniMap, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState, 
  addEdge,
  Handle,
  Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Plus, Trash2, Database, Link } from 'lucide-react';

// Custom Connection Node
const ConnectionNode = ({ data, selected }) => {
  return (
    <div className={`px-4 py-3 shadow-lg rounded-lg bg-white border-2 min-w-[200px] ${
      selected ? 'border-blue-500' : 'border-gray-200'
    }`}>
      <Handle type="target" position={Position.Left} className="w-3 h-3" />
      <Handle type="source" position={Position.Right} className="w-3 h-3" />
      
      <div className="flex items-center gap-2 mb-2">
        <Link className="w-4 h-4 text-blue-600" />
        <div className="font-bold text-sm text-gray-800">Connection</div>
      </div>
      
      <div className="text-xs text-gray-600 space-y-1">
        <div><span className="font-medium">Name:</span> {data.name}</div>
        <div><span className="font-medium">Endpoint:</span> {data.endpoint}</div>
        <div><span className="font-medium">Username:</span> {data.username}</div>
        <div><span className="font-medium">Type:</span> {data.type}</div>
      </div>
    </div>
  );
};

// Custom Broker Node
const BrokerNode = ({ data, selected }) => {
  return (
    <div className={`px-4 py-3 shadow-lg rounded-lg bg-white border-2 min-w-[200px] ${
      selected ? 'border-green-500' : 'border-gray-200'
    }`}>
      <Handle type="target" position={Position.Left} className="w-3 h-3" />
      <Handle type="source" position={Position.Right} className="w-3 h-3" />
      
      <div className="flex items-center gap-2 mb-2">
        <Database className="w-4 h-4 text-green-600" />
        <div className="font-bold text-sm text-gray-800">Broker</div>
      </div>
      
      <div className="text-xs text-gray-600 space-y-1">
        <div><span className="font-medium">Name:</span> {data.name}</div>
        <div><span className="font-medium">Endpoint:</span> {data.endpoint}</div>
        <div><span className="font-medium">Username:</span> {data.username}</div>
        <div><span className="font-medium">Type:</span> {data.type}</div>
        <div><span className="font-medium">Queue:</span> {data.queue}</div>
      </div>
    </div>
  );
};

const nodeTypes = {
  connection: ConnectionNode,
  broker: BrokerNode,
};

const ConnectionBrokerFlow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodes, setSelectedNodes] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [nodeType, setNodeType] = useState('connection');
  
  const [formData, setFormData] = useState({
    name: '',
    endpoint: '',
    username: '',
    password: '',
    type: '',
    queue: ''
  });

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onSelectionChange = useCallback((elements) => {
    setSelectedNodes(elements.nodes || []);
  }, []);

  const generateId = () => `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const addNode = useCallback(() => {
    const newNode = {
      id: generateId(),
      type: nodeType,
      position: { 
        x: Math.random() * 400 + 100, 
        y: Math.random() * 300 + 100 
      },
      data: { 
        ...formData,
        label: formData.name 
      },
    };

    setNodes((nds) => nds.concat(newNode));
    setFormData({
      name: '',
      endpoint: '',
      username: '',
      password: '',
      type: '',
      queue: ''
    });
    setShowAddForm(false);
  }, [nodeType, formData, setNodes]);

  const deleteSelectedNodes = useCallback(() => {
    const selectedIds = selectedNodes.map(node => node.id);
    setNodes((nds) => nds.filter((node) => !selectedIds.includes(node.id)));
    setEdges((eds) => eds.filter((edge) => 
      !selectedIds.includes(edge.source) && !selectedIds.includes(edge.target)
    ));
    setSelectedNodes([]);
  }, [selectedNodes, setNodes, setEdges]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isFormValid = useMemo(() => {
    const requiredFields = ['name', 'endpoint', 'username', 'password', 'type'];
    if (nodeType === 'broker') {
      requiredFields.push('queue');
    }
    return requiredFields.every(field => formData[field].trim() !== '');
  }, [formData, nodeType]);

  return (
    <div className="w-full h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Connection Broker Flow Manager</h1>
        
        {/* Controls */}
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Node
          </button>
          
          <button
            onClick={deleteSelectedNodes}
            disabled={selectedNodes.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete Selected ({selectedNodes.length})
          </button>

          <div className="text-sm text-gray-600 flex items-center">
            Total Nodes: {nodes.length} | Selected: {selectedNodes.length}
          </div>
        </div>
      </div>

      {/* Add Node Form */}
      {showAddForm && (
        <div className="bg-white border-b shadow-sm p-4">
          <div className="max-w-4xl">
            <h2 className="text-lg font-semibold mb-3">Add New Node</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Node Type</label>
                <select
                  value={nodeType}
                  onChange={(e) => setNodeType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="connection">Connection</option>
                  <option value="broker">Broker</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Endpoint *</label>
                <input
                  type="text"
                  value={formData.endpoint}
                  onChange={(e) => handleInputChange('endpoint', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://api.example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username *</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter username"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                <input
                  type="text"
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="REST, GraphQL, etc."
                />
              </div>

              {nodeType === 'broker' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Queue *</label>
                  <input
                    type="text"
                    value={formData.queue}
                    onChange={(e) => handleInputChange('queue', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter queue name"
                  />
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={addNode}
                disabled={!isFormValid}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Add Node
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Flow Area */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onSelectionChange={onSelectionChange}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-left"
        >
          <MiniMap />
          <Controls />
          <Background variant="dots" gap={12} size={1} />
        </ReactFlow>
      </div>

      {/* Instructions */}
      <div className="bg-white border-t p-3 text-sm text-gray-600">
        <div className="max-w-4xl">
          <strong>Instructions:</strong> Click "Add Node" to create Connection or Broker nodes. 
          Drag nodes to reposition them. Click and drag from node handles to create connections. 
          Select nodes and click "Delete Selected" to remove them.
          <br />
          <strong>Flow Pattern:</strong> Connection → Broker → Connection
        </div>
      </div>
    </div>
  );
};

export default ConnectionBrokerFlow;